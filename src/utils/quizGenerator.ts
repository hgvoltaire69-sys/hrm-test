import {
  ENUMERATION_BANK,
  EXPLAIN_BANK,
  IDENTIFICATION_BANK,
  MODIFIED_TF_BANK,
} from '../data/specialQuestions';
import {
  Deck,
  EnumerationQuestion,
  ExamQuestion,
  ExplainQuestion,
  IdentificationQuestion,
  McqQuestion,
  ModifiedTfQuestion,
  ReviewCard,
  SingleQuestionType,
  TestConfig,
} from '../types/reviewer';

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function filterCardsByCriterion(cards: ReviewCard[], filter: string): ReviewCard[] {
  if (filter === 'weak') {
    return cards.filter((c) => c.mastery === 'learning' || c.mastery === 'review');
  }
  if (filter === 'bookmarked') {
    return cards.filter((c) => c.bookmarked);
  }
  if (filter.startsWith('tag:')) {
    const tag = filter.slice(4);
    return cards.filter((c) => c.tag === tag);
  }
  return cards;
}

const FALLBACK_DISTRACTORS = [
  'None of the listed options',
  'All of the listed options apply equally',
  'Not applicable under any provision',
  'Requires a separate written waiver first',
];

function buildOptionsForCard(target: ReviewCard, allDeckCards: ReviewCard[]): string[] {
  if (target.options && target.options.length >= 2) {
    const unique = Array.from(new Set(target.options.map((o) => o.trim()).filter(Boolean)));
    if (unique.includes(target.answer.trim())) {
      return shuffleArray(unique);
    }
    return shuffleArray([target.answer.trim(), ...unique.slice(0, 3)]);
  }

  const peerAnswers = shuffleArray(
    allDeckCards
      .filter((c) => c.id !== target.id && c.answer.trim() !== target.answer.trim())
      .map((c) => c.answer.trim()),
  );

  const distractors: string[] = [];
  for (const ans of peerAnswers) {
    if (!distractors.includes(ans) && distractors.length < 3) {
      distractors.push(ans);
    }
  }

  for (const fallback of FALLBACK_DISTRACTORS) {
    if (distractors.length >= 3) break;
    if (fallback !== target.answer && !distractors.includes(fallback)) {
      distractors.push(fallback);
    }
  }

  return shuffleArray([target.answer, ...distractors]);
}

function getScopedCards(decks: Deck[], scopeDeckId: string): { deck: Deck; card: ReviewCard }[] {
  if (scopeDeckId === 'weak') {
    const weakPairs: { deck: Deck; card: ReviewCard }[] = [];
    decks.forEach((deck) => {
      deck.cards.forEach((card) => {
        if (card.mastery === 'learning' || card.mastery === 'review') {
          weakPairs.push({ deck, card });
        }
      });
    });
    return weakPairs;
  }

  if (scopeDeckId === 'all') {
    // Prefer Topics 5-8 (80 items) first, or include all
    const pairs: { deck: Deck; card: ReviewCard }[] = [];
    decks.forEach((deck) => {
      deck.cards.forEach((card) => pairs.push({ deck, card }));
    });
    return pairs;
  }

  const target = decks.find((d) => d.id === scopeDeckId);
  if (!target) return [];
  return target.cards.map((card) => ({ deck: target, card }));
}

function filterSpecialPool<T extends { deckId: string; cardId?: string }>(
  pool: T[],
  decks: Deck[],
  scopeDeckId: string,
): T[] {
  if (scopeDeckId === 'all') return pool;
  if (scopeDeckId === 'weak') {
    const weakIds = new Set<string>();
    decks.forEach((d) =>
      d.cards.forEach((c) => {
        if (c.mastery === 'learning' || c.mastery === 'review') weakIds.add(c.id);
      }),
    );
    const matching = pool.filter((item) => item.cardId && weakIds.has(item.cardId));
    return matching.length > 0 ? matching : pool;
  }
  if (scopeDeckId === 'quick-recall-numbers-laws') {
    return pool;
  }
  const byDeck = pool.filter((item) => item.deckId === scopeDeckId);
  return byDeck.length > 0 ? byDeck : pool;
}

function makeMcqQuestion(deck: Deck, card: ReviewCard, allCards: ReviewCard[]): McqQuestion {
  return {
    id: `mcq-${card.id}`,
    cardId: card.id,
    deckId: deck.id,
    type: 'mcq',
    topicLabel: `${deck.title.split(':')[0]} · ${card.tag ?? 'Review Item'}`,
    prompt: card.question,
    options: buildOptionsForCard(card, allCards),
    correctAnswer: card.answer,
    keyPoint: card.keyPoint ?? card.hint?.replace(/^Key point:\s*/i, '') ?? card.answer,
    greenMemorize: card.greenMemorize,
    explanation: card.explanation ?? '',
    selectedOption: '',
    flagged: false,
  };
}

function makeIdentificationPool(decks: Deck[], scopeDeckId: string): IdentificationQuestion[] {
  return filterSpecialPool(IDENTIFICATION_BANK, decks, scopeDeckId).map((seed) => ({
    ...seed,
    type: 'identification',
    termChoices: shuffleArray(seed.termChoices),
    selectedTerm: '',
    flagged: false,
  }));
}

function makeEnumerationPool(decks: Deck[], scopeDeckId: string): EnumerationQuestion[] {
  return filterSpecialPool(ENUMERATION_BANK, decks, scopeDeckId).map((seed) => ({
    ...seed,
    type: 'enumeration',
    allChoices: shuffleArray([...seed.requiredItems, ...seed.distractorItems]),
    selectedItems: [],
    flagged: false,
  }));
}

function makeModifiedTfPool(decks: Deck[], scopeDeckId: string): ModifiedTfQuestion[] {
  return filterSpecialPool(MODIFIED_TF_BANK, decks, scopeDeckId).map((seed) => {
    const choices = seed.isTrue
      ? shuffleArray(seed.correctionChoices)
      : shuffleArray(
          Array.from(new Set([seed.correctCorrection, ...seed.correctionChoices])).slice(0, 4),
        );
    return {
      ...seed,
      type: 'modified_tf',
      prompt: `${seed.statementPrefix}${seed.underlinedPart}${seed.statementSuffix}`,
      correctionChoices: choices,
      selectedTruth: '',
      selectedCorrection: '',
      flagged: false,
    };
  });
}

function makeExplainPool(decks: Deck[], scopeDeckId: string): ExplainQuestion[] {
  return filterSpecialPool(EXPLAIN_BANK, decks, scopeDeckId).map((seed) => ({
    ...seed,
    type: 'explain',
    allConcepts: shuffleArray([
      ...seed.coreConcepts,
      ...seed.detailConcepts,
      ...seed.trapConcepts,
    ]),
    selectedConcepts: [],
    depthMode: 'short',
    flagged: false,
  }));
}

export function getAvailableCountForTest(
  decks: Deck[],
  testType: TestConfig['testType'],
  scopeDeckId: string,
): number {
  const scopedCards = getScopedCards(decks, scopeDeckId);
  if (testType === 'mcq') return scopedCards.length;
  if (testType === 'identification')
    return filterSpecialPool(IDENTIFICATION_BANK, decks, scopeDeckId).length;
  if (testType === 'enumeration')
    return filterSpecialPool(ENUMERATION_BANK, decks, scopeDeckId).length;
  if (testType === 'modified_tf')
    return filterSpecialPool(MODIFIED_TF_BANK, decks, scopeDeckId).length;
  if (testType === 'explain')
    return filterSpecialPool(EXPLAIN_BANK, decks, scopeDeckId).length;

  // Mixed compiled exam
  return (
    scopedCards.length +
    filterSpecialPool(IDENTIFICATION_BANK, decks, scopeDeckId).length +
    filterSpecialPool(ENUMERATION_BANK, decks, scopeDeckId).length +
    filterSpecialPool(MODIFIED_TF_BANK, decks, scopeDeckId).length +
    filterSpecialPool(EXPLAIN_BANK, decks, scopeDeckId).length
  );
}

export function generateTestQuestions(decks: Deck[], config: TestConfig): ExamQuestion[] {
  const scopedPairs = getScopedCards(decks, config.scopeDeckId);
  const allDeckCards = decks.flatMap((d) => d.cards);

  const mcqPool = shuffleArray(scopedPairs).map(({ deck, card }) =>
    makeMcqQuestion(deck, card, allDeckCards),
  );
  const idPool = shuffleArray(makeIdentificationPool(decks, config.scopeDeckId));
  const enumPool = shuffleArray(makeEnumerationPool(decks, config.scopeDeckId));
  const mtfPool = shuffleArray(makeModifiedTfPool(decks, config.scopeDeckId));
  const expPool = shuffleArray(makeExplainPool(decks, config.scopeDeckId));

  if (config.testType === 'mcq') {
    const count = config.questionCount <= 0 ? mcqPool.length : Math.min(config.questionCount, mcqPool.length);
    return mcqPool.slice(0, count);
  }
  if (config.testType === 'identification') {
    const count = config.questionCount <= 0 ? idPool.length : Math.min(config.questionCount, idPool.length);
    return idPool.slice(0, count);
  }
  if (config.testType === 'enumeration') {
    const count = config.questionCount <= 0 ? enumPool.length : Math.min(config.questionCount, enumPool.length);
    return enumPool.slice(0, count);
  }
  if (config.testType === 'modified_tf') {
    const count = config.questionCount <= 0 ? mtfPool.length : Math.min(config.questionCount, mtfPool.length);
    return mtfPool.slice(0, count);
  }
  if (config.testType === 'explain') {
    const count = config.questionCount <= 0 ? expPool.length : Math.min(config.questionCount, expPool.length);
    return expPool.slice(0, count);
  }

  // Combined / Mixed exam compiling ALL 5 test types together in a balanced round-robin!
  const maxTotal =
    mcqPool.length + idPool.length + enumPool.length + mtfPool.length + expPool.length;
  const targetTotal =
    config.questionCount <= 0 ? maxTotal : Math.min(config.questionCount, maxTotal);

  const buckets: Record<SingleQuestionType, ExamQuestion[]> = {
    mcq: mcqPool,
    identification: idPool,
    enumeration: enumPool,
    modified_tf: mtfPool,
    explain: expPool,
  };
  const order: SingleQuestionType[] = [
    'mcq',
    'identification',
    'modified_tf',
    'enumeration',
    'explain',
  ];
  const indices: Record<SingleQuestionType, number> = {
    mcq: 0,
    identification: 0,
    enumeration: 0,
    modified_tf: 0,
    explain: 0,
  };

  const compiled: ExamQuestion[] = [];
  let addedInPass = true;

  while (compiled.length < targetTotal && addedInPass) {
    addedInPass = false;
    for (const type of order) {
      if (compiled.length >= targetTotal) break;
      const bucket = buckets[type];
      const idx = indices[type];
      if (idx < bucket.length) {
        compiled.push(bucket[idx]);
        indices[type] = idx + 1;
        addedInPass = true;
      }
    }
  }

  return compiled;
}

export function isQuestionAnswered(q: ExamQuestion): boolean {
  switch (q.type) {
    case 'mcq':
      return q.selectedOption !== '';
    case 'identification':
      return q.selectedTerm !== '';
    case 'enumeration':
      return q.selectedItems.length > 0;
    case 'modified_tf':
      if (q.selectedTruth === 'true') return true;
      if (q.selectedTruth === 'false') return q.selectedCorrection !== '';
      return false;
    case 'explain':
      return q.selectedConcepts.length > 0;
  }
}

export interface QuestionEvaluation {
  isCorrect: boolean;
  headline: string;
  userSummary: string;
  correctSummary: string;
  whyWrongDetails: string[];
}

export function evaluateQuestion(q: ExamQuestion): QuestionEvaluation {
  switch (q.type) {
    case 'mcq': {
      const isCorrect = q.selectedOption === q.correctAnswer;
      const whyWrongDetails: string[] = [];
      if (!isCorrect) {
        if (!q.selectedOption) {
          whyWrongDetails.push('No option was selected.');
        } else {
          const reason = q.distractorReasons?.[q.selectedOption];
          whyWrongDetails.push(
            reason ??
              `You selected "${q.selectedOption}", which does not match the legal rule or concept asked.`,
          );
        }
        if (q.explanation) whyWrongDetails.push(q.explanation);
      }
      return {
        isCorrect,
        headline: isCorrect ? 'Correct!' : 'Incorrect Multiple Choice Answer',
        userSummary: q.selectedOption || '(Unanswered)',
        correctSummary: q.correctAnswer,
        whyWrongDetails,
      };
    }

    case 'identification': {
      const isCorrect = q.selectedTerm === q.correctAnswer;
      const whyWrongDetails: string[] = [];
      if (!isCorrect) {
        if (!q.selectedTerm) {
          whyWrongDetails.push('No term or legal citation was tapped.');
        } else {
          const note = q.choiceNotes?.[q.selectedTerm];
          whyWrongDetails.push(
            note
              ? `Why "${q.selectedTerm}" is wrong here: ${note}`
              : `"${q.selectedTerm}" refers to a different rule in the reviewer.`,
          );
        }
        if (q.explanation) whyWrongDetails.push(q.explanation);
      }
      return {
        isCorrect,
        headline: isCorrect ? 'Correct Identification!' : 'Incorrect Identification',
        userSummary: q.selectedTerm || '(Unanswered)',
        correctSummary: q.correctAnswer,
        whyWrongDetails,
      };
    }

    case 'enumeration': {
      const selectedSet = new Set(q.selectedItems);
      const requiredSet = new Set(q.requiredItems);
      const missed = q.requiredItems.filter((item) => !selectedSet.has(item));
      const wronglyIncluded = q.selectedItems.filter((item) => !requiredSet.has(item));
      const isCorrect = missed.length === 0 && wronglyIncluded.length === 0;

      const whyWrongDetails: string[] = [];
      if (!isCorrect) {
        if (missed.length > 0) {
          whyWrongDetails.push(`You missed ${missed.length} required item(s): ${missed.join('; ')}.`);
        }
        wronglyIncluded.forEach((wrong) => {
          const note = q.distractorNotes?.[wrong];
          whyWrongDetails.push(
            note
              ? `Wrongly included "${wrong}": ${note}`
              : `Wrongly included "${wrong}", which does not belong to this list.`,
          );
        });
        if (q.explanation) whyWrongDetails.push(q.explanation);
      }

      return {
        isCorrect,
        headline: isCorrect
          ? 'Complete & Exact Enumeration!'
          : `Incomplete or Incorrect Enumeration (${q.requiredItems.length - missed.length}/${q.requiredItems.length} right, ${wronglyIncluded.length} wrong)`,
        userSummary:
          q.selectedItems.length > 0 ? q.selectedItems.join(' · ') : '(No items selected)',
        correctSummary: q.requiredItems.join(' · '),
        whyWrongDetails,
      };
    }

    case 'modified_tf': {
      const expectedTruth = q.isTrue ? 'true' : 'false';
      const isCorrect =
        q.selectedTruth === expectedTruth &&
        (q.isTrue || q.selectedCorrection === q.correctCorrection);

      const whyWrongDetails: string[] = [];
      if (!isCorrect) {
        if (!q.selectedTruth) {
          whyWrongDetails.push('You did not select True or False.');
        } else if (q.isTrue && q.selectedTruth === 'false') {
          whyWrongDetails.push(
            `You marked FALSE, but the underlined phrase ("${q.underlinedPart}") is actually TRUE as written.`,
          );
        } else if (!q.isTrue && q.selectedTruth === 'true') {
          whyWrongDetails.push(
            `You marked TRUE, but the underlined phrase ("${q.underlinedPart}") makes the statement FALSE. It should be replaced with: "${q.correctCorrection}".`,
          );
        } else if (!q.isTrue && q.selectedTruth === 'false') {
          whyWrongDetails.push(
            `You correctly spotted that the statement is FALSE, but tapped "${q.selectedCorrection || '(none)'}" instead of the exact correction: "${q.correctCorrection}".`,
          );
        }
        if (q.explanation) whyWrongDetails.push(q.explanation);
      }

      return {
        isCorrect,
        headline: isCorrect ? 'Correct Modified True/False!' : 'Incorrect Modified True/False',
        userSummary:
          q.selectedTruth === 'true'
            ? 'TRUE'
            : q.selectedTruth === 'false'
              ? `FALSE → "${q.selectedCorrection || 'No correction chosen'}"`
              : '(Unanswered)',
        correctSummary: q.isTrue
          ? 'TRUE'
          : `FALSE → Replace "${q.underlinedPart}" with "${q.correctCorrection}"`,
        whyWrongDetails,
      };
    }

    case 'explain': {
      const selectedSet = new Set(q.selectedConcepts);
      const expected =
        q.depthMode === 'full' ? [...q.coreConcepts, ...q.detailConcepts] : q.coreConcepts;
      const missed = expected.filter((c) => !selectedSet.has(c));
      const pickedTraps = q.selectedConcepts.filter((c) => q.trapConcepts.includes(c));
      const isCorrect = missed.length === 0 && pickedTraps.length === 0;

      const whyWrongDetails: string[] = [];
      if (!isCorrect) {
        if (missed.length > 0) {
          whyWrongDetails.push(
            `Missing key concept(s) for ${q.depthMode === 'full' ? 'a full answer' : 'a short phrase'}: ${missed.join(' | ')}.`,
          );
        }
        pickedTraps.forEach((trap) => {
          const note = q.trapNotes?.[trap];
          whyWrongDetails.push(note ? `Inaccurate concept "${trap}": ${note}` : `Inaccurate concept: "${trap}".`);
        });
        if (q.explanation) whyWrongDetails.push(q.explanation);
      }

      return {
        isCorrect,
        headline: isCorrect
          ? `Strong Explanation (${q.depthMode === 'full' ? 'Full Answer' : 'Short Phrase'})!`
          : 'Explanation Needs Refinement',
        userSummary:
          q.selectedConcepts.length > 0 ? q.selectedConcepts.join(' · ') : '(No concepts selected)',
        correctSummary: expected.join(' · '),
        whyWrongDetails,
      };
    }
  }
}
