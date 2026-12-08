import { describe, expect, it } from 'vitest';
import { SAMPLE_DECKS } from '../data/sampleDecks';
import { parseReviewerImport } from './importParser';
import {
  evaluateQuestion,
  generateTestQuestions,
  isQuestionAnswered,
} from './quizGenerator';

describe('parseReviewerImport', () => {
  it('parses structured JSON deck with metadata and cards', () => {
    const json = JSON.stringify({
      title: 'Labor Law',
      category: 'HRM',
      cards: [
        {
          question: 'When is 13th month pay due?',
          answer: 'On or before December 24',
          options: ['December 15', 'On or before December 24', 'December 31', 'January 15'],
          tag: 'Topic 5',
        },
      ],
    });

    const result = parseReviewerImport(json, 'labor.json');
    expect(result.detectedFormat).toBe('json');
    expect(result.suggestedTitle).toBe('Labor Law');
    expect(result.cards).toHaveLength(1);
    expect(result.cards[0].answer).toBe('On or before December 24');
  });

  it('parses CSV with quoted fields and pipe-separated options', () => {
    const csv = [
      'question,answer,explanation,tag,options',
      '"What does SEBA stand for?","Sole and Exclusive Bargaining Agent","Chosen in a certification election.","Topic 6","Sole and Exclusive Bargaining Agent|Single Entry Board|Special Employment Benefit|Supervisory Bargaining Act"',
    ].join('\n');

    const result = parseReviewerImport(csv, 'seba.csv');
    expect(result.detectedFormat).toBe('csv');
    expect(result.cards).toHaveLength(1);
    expect(result.cards[0].options).toHaveLength(4);
  });
});

describe('sampleDecks & multi-format test engine', () => {
  it('ensures Topics 5-8 each have 20 items and Quick-Recall has 35 items with valid options', () => {
    expect(SAMPLE_DECKS).toHaveLength(5);
    expect(SAMPLE_DECKS[0].cards).toHaveLength(20);
    expect(SAMPLE_DECKS[1].cards).toHaveLength(20);
    expect(SAMPLE_DECKS[2].cards).toHaveLength(20);
    expect(SAMPLE_DECKS[3].cards).toHaveLength(20);
    expect(SAMPLE_DECKS[4].cards).toHaveLength(35);

    for (const deck of SAMPLE_DECKS) {
      for (const card of deck.cards) {
        expect(card.question.trim().length).toBeGreaterThan(0);
        expect(card.answer.trim().length).toBeGreaterThan(0);
        expect(card.keyPoint?.trim().length).toBeGreaterThan(0);
        if (card.options) {
          expect(card.options.length).toBeGreaterThanOrEqual(4);
          expect(card.options).toContain(card.answer);
        }
      }
    }
  });

  it('compiles all 5 test types together in mixed exam mode and picks max questions when questionCount is 0', () => {
    const questions = generateTestQuestions(SAMPLE_DECKS, {
      testType: 'mixed',
      mode: 'exam',
      scopeDeckId: 'all',
      questionCount: 0,
      timeLimitMinutes: 15,
    });

    expect(questions.length).toBeGreaterThan(25);
    const types = new Set(questions.map((q) => q.type));
    expect(types.has('mcq')).toBe(true);
    expect(types.has('identification')).toBe(true);
    expect(types.has('enumeration')).toBe(true);
    expect(types.has('modified_tf')).toBe(true);
    expect(types.has('explain')).toBe(true);
  });

  it('provides specific diagnostic wrong-answer feedback across Identification, Enumeration, Modified T/F, and Explain', () => {
    const [idQ] = generateTestQuestions(SAMPLE_DECKS, {
      testType: 'identification',
      mode: 'practice',
      scopeDeckId: 'topic-5-compensation-benefits',
      questionCount: 1,
      timeLimitMinutes: 10,
    });
    expect(idQ.type).toBe('identification');
    if (idQ.type === 'identification') {
      const wrongChoice = idQ.termChoices.find((t) => t !== idQ.correctAnswer)!;
      const ev = evaluateQuestion({ ...idQ, selectedTerm: wrongChoice });
      expect(ev.isCorrect).toBe(false);
      expect(ev.whyWrongDetails.length).toBeGreaterThan(0);
    }

    const [enumQ] = generateTestQuestions(SAMPLE_DECKS, {
      testType: 'enumeration',
      mode: 'practice',
      scopeDeckId: 'topic-7-grievance-discipline-dispute',
      questionCount: 1,
      timeLimitMinutes: 10,
    });
    if (enumQ.type === 'enumeration') {
      const ev = evaluateQuestion({
        ...enumQ,
        selectedItems: [enumQ.requiredItems[0], enumQ.distractorItems[0]],
      });
      expect(ev.isCorrect).toBe(false);
      expect(ev.whyWrongDetails.some((d) => d.includes('missed'))).toBe(true);
      expect(ev.whyWrongDetails.some((d) => d.includes('Wrongly included'))).toBe(true);
    }

    const [mtfQ] = generateTestQuestions(SAMPLE_DECKS, {
      testType: 'modified_tf',
      mode: 'practice',
      scopeDeckId: 'all',
      questionCount: 1,
      timeLimitMinutes: 10,
    });
    if (mtfQ.type === 'modified_tf') {
      const wrongTruth = mtfQ.isTrue ? 'false' : 'true';
      const ev = evaluateQuestion({ ...mtfQ, selectedTruth: wrongTruth });
      expect(ev.isCorrect).toBe(false);
      expect(ev.whyWrongDetails.length).toBeGreaterThan(0);
    }

    const [expQ] = generateTestQuestions(SAMPLE_DECKS, {
      testType: 'explain',
      mode: 'practice',
      scopeDeckId: 'topic-5-compensation-benefits',
      questionCount: 0,
      timeLimitMinutes: 10,
    });
    expect(expQ.type).toBe('explain');
    if (expQ.type === 'explain') {
      // Unanswered is false
      expect(isQuestionAnswered(expQ)).toBe(false);

      // Short phrase / keyword match -> marked correct WITH feedback
      const shortMatch = { ...expQ, userResponse: expQ.acceptedKeywords[0] };
      expect(isQuestionAnswered(shortMatch)).toBe(true);
      const closeEv = evaluateQuestion(shortMatch);
      expect(closeEv.isCorrect).toBe(true);
      expect(closeEv.whyWrongDetails.length).toBeGreaterThan(0);

      // Contradiction -> marked incorrect with reason
      if (expQ.contradictionPhrases && expQ.contradictionPhrases.length > 0) {
        const contraEv = evaluateQuestion({
          ...expQ,
          userResponse: expQ.contradictionPhrases[0].phrase,
        });
        expect(contraEv.isCorrect).toBe(false);
        expect(contraEv.whyWrongDetails.length).toBeGreaterThan(0);
      }

      // Unrelated gibberish -> marked incorrect
      const wrongEv = evaluateQuestion({
        ...expQ,
        userResponse: 'completely unrelated banana pizza statement',
      });
      expect(wrongEv.isCorrect).toBe(false);
    }
  });
});
