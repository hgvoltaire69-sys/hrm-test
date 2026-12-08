import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  HelpCircle,
  Layers,
  ListChecks,
  MessageSquareText,
  Play,
  Timer,
} from 'lucide-react';
import { Deck, ExamMode, TestType } from '../types/reviewer';

interface HomeHubProps {
  decks: Deck[];
  skipIntro: boolean;
  initialScopeId?: string | null;
  onStartTest: (options: {
    testType: TestType;
    mode: ExamMode;
    scopeDeckId: string;
  }) => void;
  onStartFlashcards: (scopeDeckId: string) => void;
  onIntroFinished: () => void;
}

const TEST_TYPES: {
  id: Exclude<TestType, 'mixed'>;
  title: string;
  desc: string;
  icon: typeof CheckCircle2;
}[] = [
  {
    id: 'mcq',
    title: 'Multiple Choice',
    desc: '4 options per item with wrong-answer feedback',
    icon: CheckCircle2,
  },
  {
    id: 'identification',
    title: 'Identification',
    desc: 'Tap the exact law, article, figure, or term',
    icon: HelpCircle,
  },
  {
    id: 'enumeration',
    title: 'Enumeration',
    desc: 'Select every item belonging to the rule or list',
    icon: ListChecks,
  },
  {
    id: 'modified_tf',
    title: 'Modified True or False',
    desc: 'Spot true rules or replace the underlined error',
    icon: CheckSquare,
  },
  {
    id: 'explain',
    title: 'Explain in Your Own Words',
    desc: 'Short phrase or full explanation via concept chips',
    icon: MessageSquareText,
  },
];

export function HomeHub({
  decks,
  skipIntro,
  initialScopeId = null,
  onStartTest,
  onStartFlashcards,
  onIntroFinished,
}: HomeHubProps) {
  const [introStage, setIntroStage] = useState<'greeting' | 'settled'>(
    skipIntro ? 'settled' : 'greeting',
  );
  const [selectedTopic, setSelectedTopic] = useState<string | null>(initialScopeId);
  const onIntroFinishedRef = useRef(onIntroFinished);
  onIntroFinishedRef.current = onIntroFinished;

  useEffect(() => {
    if (skipIntro) {
      setIntroStage('settled');
      return;
    }
    const timer = window.setTimeout(() => {
      setIntroStage('settled');
      onIntroFinishedRef.current();
    }, 1850);
    return () => window.clearTimeout(timer);
  }, [skipIntro]);

  const totalItems = decks.reduce((sum, d) => sum + d.cards.length, 0);

  const selectedDeckObj =
    selectedTopic && selectedTopic !== 'all'
      ? decks.find((d) => d.id === selectedTopic)
      : null;

  const selectedLabel =
    selectedTopic === 'all'
      ? 'All Topics (Topics 5–8 + Quick-Recall)'
      : selectedDeckObj?.title ?? '';

  // STEP 2: User picked a topic -> Choose Test Type or Flashcards
  if (selectedTopic) {
    return (
      <div className="flow-stage mode-step-enter">
        <div className="flow-top-bar">
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => setSelectedTopic(null)}
          >
            <ArrowLeft size={16} />
            <span>Change Topic</span>
          </button>
          <span className="pill pill-accent">
            {selectedTopic === 'all' ? `${totalItems} Items` : selectedDeckObj?.category}
          </span>
        </div>

        <div className="flow-header-block">
          <p className="flow-eyebrow">{selectedLabel}</p>
          <h2 className="flow-question">What type of review would you like?</h2>
        </div>

        <div className="flow-section">
          <div className="mono-label">Compiled Exam (All 5 Test Types Together)</div>
          <div className="exam-cta-grid">
            <button
              type="button"
              className="choice-card primary"
              onClick={() =>
                onStartTest({
                  testType: 'mixed',
                  mode: 'practice',
                  scopeDeckId: selectedTopic,
                })
              }
            >
              <div className="choice-card-head">
                <Play size={18} />
                <span>Practice Exam</span>
                <ArrowRight size={16} style={{ marginLeft: 'auto' }} />
              </div>
              <p>All 5 test types compiled with instant wrong-answer feedback.</p>
            </button>

            <button
              type="button"
              className="choice-card"
              onClick={() =>
                onStartTest({
                  testType: 'mixed',
                  mode: 'exam',
                  scopeDeckId: selectedTopic,
                })
              }
            >
              <div className="choice-card-head">
                <Timer size={18} />
                <span>Real Exam Mode</span>
                <ArrowRight size={16} style={{ marginLeft: 'auto' }} />
              </div>
              <p>Timed full exam compiling all 5 test types, graded at the end.</p>
            </button>
          </div>
        </div>

        <div className="flow-section">
          <div className="mono-label">Or Choose a Specific Test Type or Flashcards</div>
          <div className="choice-grid">
            {TEST_TYPES.map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  type="button"
                  className="choice-card"
                  onClick={() =>
                    onStartTest({
                      testType: t.id,
                      mode: 'practice',
                      scopeDeckId: selectedTopic,
                    })
                  }
                >
                  <div className="choice-card-head">
                    <Icon size={17} color="var(--accent)" />
                    <span>{t.title}</span>
                  </div>
                  <p>{t.desc}</p>
                </button>
              );
            })}

            <button
              type="button"
              className="choice-card flashcard-choice"
              onClick={() => onStartFlashcards(selectedTopic)}
            >
              <div className="choice-card-head">
                <BookOpen size={17} color="var(--accent-warm)" />
                <span>Flashcards</span>
              </div>
              <p>Tap-to-flip study cards with Key Points &amp; Laws to memorize</p>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // STEP 1: Initial Startup Greeting -> Flows Upwards -> "Which would you like to review first?" -> Topics
  return (
    <div className={`startup-stage ${introStage === 'settled' ? 'is-settled' : 'is-greeting'}`}>
      <div className="greeting-anchor">
        <h1 className="greeting-title">HRM Review, kasi p*tangina ni Doc</h1>
      </div>

      <div className={`topics-reveal ${introStage === 'settled' ? 'visible' : ''}`}>
        <p className="flow-prompt">Which would you like to review first?</p>

        <div className="topic-choice-list">
          {decks.map((deck, idx) => {
            const shortTag = idx < 4 ? `Topic ${idx + 5}` : 'Quick-Recall';
            return (
              <button
                key={deck.id}
                type="button"
                className="topic-row-card"
                style={{ transitionDelay: `${0.12 + idx * 0.06}s` }}
                onClick={() => setSelectedTopic(deck.id)}
              >
                <div className="topic-row-left">
                  <span className="topic-row-badge">{shortTag}</span>
                  <div>
                    <div className="topic-row-title">{deck.title}</div>
                    <div className="topic-row-meta">{deck.cards.length} items</div>
                  </div>
                </div>
                <ArrowRight size={18} className="topic-row-arrow" />
              </button>
            );
          })}

          <button
            type="button"
            className="topic-row-card all-topics"
            style={{ transitionDelay: `${0.12 + decks.length * 0.06}s` }}
            onClick={() => setSelectedTopic('all')}
          >
            <div className="topic-row-left">
              <span className="topic-row-badge all">All</span>
              <div>
                <div className="topic-row-title">All Topics (Topics 5–8 + Quick-Recall)</div>
                <div className="topic-row-meta">{totalItems} items · Full final exam scope</div>
              </div>
            </div>
            <Layers size={18} className="topic-row-arrow" />
          </button>
        </div>
      </div>
    </div>
  );
}
