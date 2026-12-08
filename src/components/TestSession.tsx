import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Flag,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  Deck,
  ExamMode,
  ExamQuestion,
  TestConfig,
  TestType,
} from '../types/reviewer';
import {
  evaluateQuestion,
  generateTestQuestions,
  getAvailableCountForTest,
  isQuestionAnswered,
} from '../utils/quizGenerator';

interface TestSessionProps {
  decks: Deck[];
  initialConfig: {
    testType: TestType;
    mode: ExamMode;
    scopeDeckId: string;
    autoStartToken?: number;
  };
  onGoHome: () => void;
}

type TestPhase = 'setup' | 'active' | 'results';

const TEST_TYPE_LABELS: Record<TestType, string> = {
  mixed: 'Compiled Exam (All 5 Types)',
  mcq: 'Multiple Choice',
  identification: 'Identification',
  enumeration: 'Enumeration',
  modified_tf: 'Modified True or False',
  explain: 'Explain in Your Own Words',
};

const TIME_OPTIONS = [5, 10, 15, 20, 30];

export function TestSession({
  decks,
  initialConfig,
  onGoHome,
}: TestSessionProps) {
  const [phase, setPhase] = useState<TestPhase>('setup');
  const [testType, setTestType] = useState<TestType>(initialConfig.testType);
  const [mode, setMode] = useState<ExamMode>(initialConfig.mode);
  const [scopeDeckId, setScopeDeckId] = useState<string>(initialConfig.scopeDeckId);
  const [questionCount, setQuestionCount] = useState<number>(15);
  const [timeLimitMinutes, setTimeLimitMinutes] = useState<number>(15);

  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [checkedPractice, setCheckedPractice] = useState<Record<number, boolean>>({});
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect'>('all');

  const availableCount = useMemo(
    () => getAvailableCountForTest(decks, testType, scopeDeckId),
    [decks, testType, scopeDeckId],
  );

  const startWithConfig = (cfg: TestConfig) => {
    const generated = generateTestQuestions(decks, cfg);
    setQuestions(generated);
    setCurrentIdx(0);
    setCheckedPractice({});
    setSecondsElapsed(0);
    setReviewFilter('all');
    setPhase(generated.length > 0 ? 'active' : 'setup');
  };

  useEffect(() => {
    setTestType(initialConfig.testType);
    setMode(initialConfig.mode);
    setScopeDeckId(initialConfig.scopeDeckId);

    if (initialConfig.autoStartToken) {
      const count = initialConfig.mode === 'exam' ? 20 : 12;
      setQuestionCount(count);
      startWithConfig({
        testType: initialConfig.testType,
        mode: initialConfig.mode,
        scopeDeckId: initialConfig.scopeDeckId,
        questionCount: count,
        timeLimitMinutes: 15,
      });
    } else {
      setPhase('setup');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialConfig.autoStartToken]);

  const getScopeTitle = () => {
    if (scopeDeckId === 'all') return 'All Topics 5–8 + Recall';
    return decks.find((d) => d.id === scopeDeckId)?.title ?? 'Custom Scope';
  };

  const finishTest = () => {
    setPhase('results');
  };

  useEffect(() => {
    if (phase !== 'active') return;
    const timer = window.setInterval(() => {
      setSecondsElapsed((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  useEffect(() => {
    if (phase === 'active' && mode === 'exam' && secondsElapsed >= timeLimitMinutes * 60) {
      finishTest();
    }
  }, [phase, mode, secondsElapsed, timeLimitMinutes]);

  const resetQuestionAnswer = (q: ExamQuestion): ExamQuestion => {
    switch (q.type) {
      case 'mcq':
        return { ...q, selectedOption: '', flagged: false };
      case 'identification':
        return { ...q, selectedTerm: '', flagged: false };
      case 'enumeration':
        return { ...q, selectedItems: [], flagged: false };
      case 'modified_tf':
        return { ...q, selectedTruth: '', selectedCorrection: '', flagged: false };
      case 'explain':
        return { ...q, selectedConcepts: [], flagged: false };
    }
  };

  const retryMissed = () => {
    const missed = questions
      .filter((q) => !evaluateQuestion(q).isCorrect)
      .map(resetQuestionAnswer);
    if (missed.length === 0) return;
    setQuestions(missed);
    setCurrentIdx(0);
    setCheckedPractice({});
    setSecondsElapsed(0);
    setReviewFilter('all');
    setPhase('active');
  };

  const updateCurrentQuestion = (updater: (q: ExamQuestion) => ExamQuestion) => {
    if (mode === 'practice' && checkedPractice[currentIdx]) return;
    setQuestions((prev) => prev.map((q, idx) => (idx === currentIdx ? updater(q) : q)));
  };

  const toggleFlag = () => {
    setQuestions((prev) =>
      prev.map((q, idx) => (idx === currentIdx ? { ...q, flagged: !q.flagged } : q)),
    );
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (phase === 'setup') {
    return (
      <div className="quiz-container">
        <div className="section-header">
          <div>
            <span className="pill pill-accent" style={{ marginBottom: 6 }}>
              Zero-Typing Mobile Test Studio
            </span>
            <h2 className="section-title">Configure Test or Exam</h2>
            <p className="section-subtitle">
              Test a single format or compile all 5 types into a Practice or Real Exam.
            </p>
          </div>
        </div>

        <div className="panel" style={{ padding: 22, display: 'grid', gap: 20 }}>
          <div>
            <div className="field-label">Test Format</div>
            <div className="tap-chip-grid">
              {(Object.keys(TEST_TYPE_LABELS) as TestType[]).map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`tap-chip ${testType === t ? 'active' : ''}`}
                  onClick={() => setTestType(t)}
                >
                  {TEST_TYPE_LABELS[t]}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="field-label">Mode</div>
            <div className="tap-chip-grid two-col">
              <button
                type="button"
                className={`tap-chip ${mode === 'practice' ? 'active' : ''}`}
                onClick={() => setMode('practice')}
              >
                Practice Mode (Instant Feedback)
              </button>
              <button
                type="button"
                className={`tap-chip ${mode === 'exam' ? 'active' : ''}`}
                onClick={() => setMode('exam')}
              >
                Real Exam Mode (Timed &amp; Graded at End)
              </button>
            </div>
          </div>

          <div>
            <div className="field-label">Scope / Topic</div>
            <div className="tap-chip-grid">
              <button
                type="button"
                className={`tap-chip ${scopeDeckId === 'all' ? 'active' : ''}`}
                onClick={() => setScopeDeckId('all')}
              >
                All Topics 5–8 + Recall
              </button>
              {decks.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  className={`tap-chip ${scopeDeckId === d.id ? 'active' : ''}`}
                  onClick={() => setScopeDeckId(d.id)}
                >
                  {idx < 4 ? `Topic ${idx + 5}` : 'Quick-Recall'}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="field-label">Number of Questions (Available: {availableCount})</div>
            <div className="tap-chip-grid">
              {[5, 10, 15, 20, 0].map((n) => (
                <button
                  key={n}
                  type="button"
                  className={`tap-chip ${questionCount === n ? 'active' : ''}`}
                  onClick={() => setQuestionCount(n)}
                >
                  {n === 0 ? `All (${Math.min(25, availableCount)})` : `${n} Questions`}
                </button>
              ))}
            </div>
          </div>

          {mode === 'exam' && (
            <div>
              <div className="field-label">Exam Time Limit</div>
              <div className="tap-chip-grid">
                {TIME_OPTIONS.map((mins) => (
                  <button
                    key={mins}
                    type="button"
                    className={`tap-chip ${timeLimitMinutes === mins ? 'active' : ''}`}
                    onClick={() => setTimeLimitMinutes(mins)}
                  >
                    {mins} min
                  </button>
                ))}
              </div>
            </div>
          )}

          <div
            style={{
              paddingTop: 14,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              justifyContent: 'space-between',
              gap: 10,
              flexWrap: 'wrap',
            }}
          >
            <button type="button" className="btn btn-secondary" onClick={onGoHome}>
              Back to Start
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={availableCount === 0}
              onClick={() =>
                startWithConfig({
                  testType,
                  mode,
                  scopeDeckId,
                  questionCount,
                  timeLimitMinutes,
                })
              }
            >
              <Play size={16} />
              <span>Start {mode === 'exam' ? 'Real Exam' : 'Practice Test'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'results') {
    const evaluations = questions.map((q) => ({ q, ev: evaluateQuestion(q) }));
    const correctCount = evaluations.filter((e) => e.ev.isCorrect).length;
    const total = questions.length;
    const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
    const missedCount = total - correctCount;
    const visible =
      reviewFilter === 'incorrect' ? evaluations.filter((e) => !e.ev.isCorrect) : evaluations;

    return (
      <div className="quiz-container">
        <div className="panel" style={{ padding: 26, marginBottom: 22, textAlign: 'center' }}>
          <span
            className={`pill ${
              pct >= 75 ? 'pill-success' : pct >= 50 ? 'pill-warning' : 'pill-danger'
            }`}
            style={{ fontSize: '0.82rem', padding: '5px 14px', marginBottom: 10 }}
          >
            {pct >= 75
              ? 'Strong Exam Readiness'
              : pct >= 50
                ? 'Keep Reviewing Key Points'
                : 'Review Feedback Below'}
          </span>

          <h2 className="section-title" style={{ fontSize: '2rem', marginTop: 4 }}>
            {correctCount} / {total} ({pct}%)
          </h2>
          <p className="section-subtitle">
            {TEST_TYPE_LABELS[testType]} · {getScopeTitle()} · {formatTimer(secondsElapsed)}
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 10,
              flexWrap: 'wrap',
              marginTop: 20,
            }}
          >
            <button type="button" className="btn btn-secondary" onClick={() => setPhase('setup')}>
              <RotateCcw size={15} />
              <span>New Test</span>
            </button>
            {missedCount > 0 && (
              <button type="button" className="btn btn-primary" onClick={retryMissed}>
                <ClipboardCheck size={15} />
                <span>Retry {missedCount} Missed</span>
              </button>
            )}
          </div>
        </div>

        <div className="toolbar-row">
          <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>
            Diagnostic Answer Breakdown
          </h3>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className={`btn btn-sm ${reviewFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setReviewFilter('all')}
            >
              All ({total})
            </button>
            <button
              type="button"
              className={`btn btn-sm ${
                reviewFilter === 'incorrect' ? 'btn-primary' : 'btn-secondary'
              }`}
              onClick={() => setReviewFilter('incorrect')}
            >
              Incorrect ({missedCount})
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {visible.map(({ q, ev }, idx) => (
            <div
              key={`${q.id}-${idx}`}
              className="panel"
              style={{
                padding: 18,
                borderLeft: `4px solid ${ev.isCorrect ? 'var(--success)' : 'var(--danger)'}`,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: 10,
                  marginBottom: 10,
                  flexWrap: 'wrap',
                }}
              >
                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  {ev.isCorrect ? (
                    <CheckCircle2 size={18} color="var(--success)" />
                  ) : (
                    <XCircle size={18} color="var(--danger)" />
                  )}
                  <span className="pill pill-accent">{TEST_TYPE_LABELS[q.type]}</span>
                </div>
                <span className="pill pill-neutral">{q.topicLabel}</span>
              </div>

              <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 10 }}>
                {q.prompt}
              </div>

              <div style={{ fontSize: '0.86rem', display: 'grid', gap: 8 }}>
                <div>
                  <span style={{ color: 'var(--text-muted)' }}>Your answer: </span>
                  <span
                    style={{
                      fontWeight: 600,
                      color: ev.isCorrect ? 'var(--success)' : 'var(--danger)',
                    }}
                  >
                    {ev.userSummary}
                  </span>
                </div>

                {!ev.isCorrect && (
                  <>
                    <div>
                      <span style={{ color: 'var(--text-muted)' }}>Correct answer: </span>
                      <span style={{ fontWeight: 600, color: 'var(--success)' }}>
                        {ev.correctSummary}
                      </span>
                    </div>

                    {ev.whyWrongDetails.length > 0 && (
                      <div className="feedback-box wrong">
                        <strong>Why it was wrong:</strong>
                        <ul>
                          {ev.whyWrongDetails.map((line, i) => (
                            <li key={i}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}

                <div className="cue-box yellow">
                  <span className="cue-label">
                    <mark className="hl-yellow">Key Point</mark>
                  </span>
                  <div>{q.keyPoint}</div>
                </div>

                {q.greenMemorize && q.greenMemorize.length > 0 && (
                  <div className="green-chip-row">
                    {q.greenMemorize.map((g) => (
                      <mark key={g} className="hl-green">
                        {g}
                      </mark>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ACTIVE QUESTION
  const current = questions[currentIdx];
  const isChecked = mode === 'practice' && Boolean(checkedPractice[currentIdx]);
  const evaluation = isChecked ? evaluateQuestion(current) : null;
  const remainingSecs =
    mode === 'exam' ? Math.max(0, timeLimitMinutes * 60 - secondsElapsed) : secondsElapsed;
  const answeredCount = questions.filter(isQuestionAnswered).length;

  return (
    <div className="quiz-container">
      <div className="toolbar-row">
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <span className="pill pill-accent">
            {mode === 'exam' ? 'Real Exam' : 'Practice'} · {currentIdx + 1}/{questions.length}
          </span>
          <span className="pill pill-neutral">{TEST_TYPE_LABELS[current.type]}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            className={`pill ${
              mode === 'exam' && remainingSecs < 60 ? 'pill-danger' : 'pill-neutral'
            }`}
            style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem' }}
          >
            <Clock size={14} />
            {mode === 'exam' ? `Left ${formatTimer(remainingSecs)}` : formatTimer(remainingSecs)}
          </span>

          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => finishTest()}
          >
            Finish ({answeredCount}/{questions.length})
          </button>
        </div>
      </div>

      <div className="quiz-layout">
        <div key={current.id} className="panel card-enter" style={{ padding: 22 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 10,
              marginBottom: 14,
              flexWrap: 'wrap',
            }}
          >
            <span className="pill pill-neutral">{current.topicLabel}</span>
            <button
              type="button"
              className={`btn btn-sm ${current.flagged ? 'btn-primary' : 'btn-ghost'}`}
              onClick={toggleFlag}
            >
              <Flag size={14} />
              <span>{current.flagged ? 'Flagged' : 'Flag'}</span>
            </button>
          </div>

          {/* 1. MULTIPLE CHOICE */}
          {current.type === 'mcq' && (
            <>
              <h3 className="question-prompt">{current.prompt}</h3>
              <div className="option-list">
                {current.options.map((opt, idx) => {
                  const letter = String.fromCharCode(65 + idx);
                  const isSelected = current.selectedOption === opt;
                  const isOptCorrect = opt === current.correctAnswer;
                  let cls = '';
                  if (isChecked) {
                    if (isOptCorrect) cls = 'correct';
                    else if (isSelected) cls = 'incorrect';
                  } else if (isSelected) {
                    cls = 'selected';
                  }
                  return (
                    <button
                      key={`${letter}-${opt}`}
                      type="button"
                      className={`option-btn ${cls}`}
                      disabled={isChecked}
                      onClick={() =>
                        updateCurrentQuestion((q) =>
                          q.type === 'mcq' ? { ...q, selectedOption: opt } : q,
                        )
                      }
                    >
                      <span className="option-letter">{letter}</span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* 2. IDENTIFICATION (Tap Bank) */}
          {current.type === 'identification' && (
            <>
              <h3 className="question-prompt">{current.prompt}</h3>
              <p className="tap-instruction">Tap the exact matching term, law, or figure:</p>
              <div className="option-list">
                {current.termChoices.map((term, idx) => {
                  const isSelected = current.selectedTerm === term;
                  const isCorrectTerm = term === current.correctAnswer;
                  let cls = '';
                  if (isChecked) {
                    if (isCorrectTerm) cls = 'correct';
                    else if (isSelected) cls = 'incorrect';
                  } else if (isSelected) {
                    cls = 'selected';
                  }
                  return (
                    <button
                      key={`${idx}-${term}`}
                      type="button"
                      className={`option-btn ${cls}`}
                      disabled={isChecked}
                      onClick={() =>
                        updateCurrentQuestion((q) =>
                          q.type === 'identification' ? { ...q, selectedTerm: term } : q,
                        )
                      }
                    >
                      <span className="option-letter">{idx + 1}</span>
                      <span>{term}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* 3. ENUMERATION (Multi-Select Checklist) */}
          {current.type === 'enumeration' && (
            <>
              <h3 className="question-prompt">{current.prompt}</h3>
              <p className="tap-instruction">
                Tap all {current.requiredItems.length} correct items · Selected:{' '}
                <strong>
                  {current.selectedItems.length}/{current.requiredItems.length}
                </strong>
              </p>
              <div className="option-list">
                {current.allChoices.map((choice) => {
                  const isSelected = current.selectedItems.includes(choice);
                  const isRequired = current.requiredItems.includes(choice);
                  let cls = '';
                  if (isChecked) {
                    if (isRequired) cls = 'correct';
                    else if (isSelected && !isRequired) cls = 'incorrect';
                  } else if (isSelected) {
                    cls = 'selected';
                  }

                  return (
                    <button
                      key={choice}
                      type="button"
                      className={`option-btn ${cls}`}
                      disabled={isChecked}
                      onClick={() =>
                        updateCurrentQuestion((q) => {
                          if (q.type !== 'enumeration') return q;
                          const exists = q.selectedItems.includes(choice);
                          return {
                            ...q,
                            selectedItems: exists
                              ? q.selectedItems.filter((i) => i !== choice)
                              : [...q.selectedItems, choice],
                          };
                        })
                      }
                    >
                      <span className="option-letter">
                        {isSelected ? <Check size={14} /> : ''}
                      </span>
                      <span>{choice}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* 4. MODIFIED TRUE OR FALSE */}
          {current.type === 'modified_tf' && (
            <>
              <div className="mtf-statement">
                {current.statementPrefix}
                <span className="mtf-underline">{current.underlinedPart}</span>
                {current.statementSuffix}
              </div>
              <p className="tap-instruction">
                Is the statement TRUE or FALSE? If FALSE, tap the replacement for the underlined
                phrase.
              </p>

              <div className="tap-chip-grid two-col" style={{ marginBottom: 16 }}>
                <button
                  type="button"
                  disabled={isChecked}
                  className={`tap-chip lg ${
                    isChecked
                      ? current.isTrue
                        ? 'correct'
                        : current.selectedTruth === 'true'
                          ? 'incorrect'
                          : ''
                      : current.selectedTruth === 'true'
                        ? 'active'
                        : ''
                  }`}
                  onClick={() =>
                    updateCurrentQuestion((q) =>
                      q.type === 'modified_tf'
                        ? { ...q, selectedTruth: 'true', selectedCorrection: '' }
                        : q,
                    )
                  }
                >
                  TRUE
                </button>
                <button
                  type="button"
                  disabled={isChecked}
                  className={`tap-chip lg ${
                    isChecked
                      ? !current.isTrue
                        ? 'correct'
                        : current.selectedTruth === 'false'
                          ? 'incorrect'
                          : ''
                      : current.selectedTruth === 'false'
                        ? 'active'
                        : ''
                  }`}
                  onClick={() =>
                    updateCurrentQuestion((q) =>
                      q.type === 'modified_tf' ? { ...q, selectedTruth: 'false' } : q,
                    )
                  }
                >
                  FALSE (Modify Underlined Phrase)
                </button>
              </div>

              {(current.selectedTruth === 'false' || (isChecked && !current.isTrue)) && (
                <div className="gentle-reveal">
                  <div className="field-label">Tap the exact correction:</div>
                  <div className="option-list" style={{ marginTop: 8 }}>
                    {current.correctionChoices.map((corr, idx) => {
                      const isSelected = current.selectedCorrection === corr;
                      const isRightCorr = !current.isTrue && corr === current.correctCorrection;
                      let cls = '';
                      if (isChecked) {
                        if (isRightCorr) cls = 'correct';
                        else if (isSelected) cls = 'incorrect';
                      } else if (isSelected) {
                        cls = 'selected';
                      }
                      return (
                        <button
                          key={corr}
                          type="button"
                          disabled={isChecked}
                          className={`option-btn ${cls}`}
                          onClick={() =>
                            updateCurrentQuestion((q) =>
                              q.type === 'modified_tf' ? { ...q, selectedCorrection: corr } : q,
                            )
                          }
                        >
                          <span className="option-letter">{String.fromCharCode(65 + idx)}</span>
                          <span>{corr}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}

          {/* 5. EXPLAIN IN YOUR OWN WORDS (Tap Concept Builder - Zero Typing) */}
          {current.type === 'explain' && (
            <>
              <div style={{ marginBottom: 8 }}>
                <span className="pill pill-accent">Bold Term: {current.targetTerm}</span>
              </div>
              <h3 className="question-prompt">{current.prompt}</h3>

              <div className="tap-chip-grid two-col" style={{ marginBottom: 14 }}>
                <button
                  type="button"
                  disabled={isChecked}
                  className={`tap-chip ${current.depthMode === 'short' ? 'active' : ''}`}
                  onClick={() =>
                    updateCurrentQuestion((q) =>
                      q.type === 'explain' ? { ...q, depthMode: 'short' } : q,
                    )
                  }
                >
                  Short Phrase ({current.coreConcepts.length} core ideas)
                </button>
                <button
                  type="button"
                  disabled={isChecked}
                  className={`tap-chip ${current.depthMode === 'full' ? 'active' : ''}`}
                  onClick={() =>
                    updateCurrentQuestion((q) =>
                      q.type === 'explain' ? { ...q, depthMode: 'full' } : q,
                    )
                  }
                >
                  Full Answer ({current.coreConcepts.length + current.detailConcepts.length} ideas)
                </button>
              </div>

              <p className="tap-instruction">
                Tap the concepts that accurately explain this term (avoid inaccurate traps):
              </p>

              <div className="option-list">
                {current.allConcepts.map((concept) => {
                  const isSelected = current.selectedConcepts.includes(concept);
                  const expectedList =
                    current.depthMode === 'full'
                      ? [...current.coreConcepts, ...current.detailConcepts]
                      : current.coreConcepts;
                  const isExpected = expectedList.includes(concept);
                  const isTrap = current.trapConcepts.includes(concept);

                  let cls = '';
                  if (isChecked) {
                    if (isExpected) cls = 'correct';
                    else if (isSelected && isTrap) cls = 'incorrect';
                  } else if (isSelected) {
                    cls = 'selected';
                  }

                  return (
                    <button
                      key={concept}
                      type="button"
                      disabled={isChecked}
                      className={`option-btn ${cls}`}
                      onClick={() =>
                        updateCurrentQuestion((q) => {
                          if (q.type !== 'explain') return q;
                          const exists = q.selectedConcepts.includes(concept);
                          return {
                            ...q,
                            selectedConcepts: exists
                              ? q.selectedConcepts.filter((c) => c !== concept)
                              : [...q.selectedConcepts, concept],
                          };
                        })
                      }
                    >
                      <span className="option-letter">
                        {isSelected ? <Check size={14} /> : ''}
                      </span>
                      <span>{concept}</span>
                    </button>
                  );
                })}
              </div>
            </>
          )}

          {/* Practice Mode Check Button */}
          {mode === 'practice' && !isChecked && (
            <div style={{ marginTop: 10, marginBottom: 14 }}>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!isQuestionAnswered(current)}
                onClick={() =>
                  setCheckedPractice((prev) => ({ ...prev, [currentIdx]: true }))
                }
              >
                Check Answer
              </button>
            </div>
          )}

          {/* Instant Feedback in Practice Mode */}
          {isChecked && evaluation && (
            <div className={`feedback-box gentle-reveal ${evaluation.isCorrect ? 'right' : 'wrong'}`}>
              <div style={{ fontWeight: 700, fontSize: '0.96rem', marginBottom: 6 }}>
                {evaluation.headline}
              </div>

              {!evaluation.isCorrect && (
                <>
                  <div style={{ fontSize: '0.86rem', marginBottom: 6 }}>
                    <strong>Correct Answer:</strong> {evaluation.correctSummary}
                  </div>
                  {evaluation.whyWrongDetails.length > 0 && (
                    <ul>
                      {evaluation.whyWrongDetails.map((line, i) => (
                        <li key={i}>{line}</li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              <div className="cue-box yellow" style={{ marginTop: 10 }}>
                <span className="cue-label">
                  <mark className="hl-yellow">Key Point to Remember</mark>
                </span>
                <div>{current.keyPoint}</div>
              </div>

              {current.greenMemorize && current.greenMemorize.length > 0 && (
                <div className="green-chip-row" style={{ marginTop: 8 }}>
                  {current.greenMemorize.map((g) => (
                    <mark key={g} className="hl-green">
                      {g}
                    </mark>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Prev / Next Navigation */}
          <div className="nav-action-row" style={{ paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => i - 1)}
            >
              <ArrowLeft size={16} />
              <span>Previous</span>
            </button>

            {currentIdx + 1 < questions.length ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setCurrentIdx((i) => i + 1)}
              >
                <span>Next</span>
                <ArrowRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => finishTest()}
              >
                <span>Finish &amp; Grade</span>
              </button>
            )}
          </div>
        </div>

        {/* Question Navigator */}
        <aside className="panel" style={{ padding: 18 }}>
          <div style={{ fontWeight: 700, fontSize: '0.86rem', marginBottom: 10 }}>
            Question Navigator
          </div>
          <div className="q-nav-grid">
            {questions.map((q, idx) => (
              <button
                key={`${q.id}-${idx}`}
                type="button"
                className={`q-nav-dot ${idx === currentIdx ? 'current' : ''} ${
                  isQuestionAnswered(q) ? 'answered' : ''
                } ${q.flagged ? 'flagged' : ''}`}
                onClick={() => setCurrentIdx(idx)}
                aria-label={`Jump to question ${idx + 1}`}
              >
                {idx + 1}
              </button>
            ))}
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: '0.74rem',
              color: 'var(--text-muted)',
              display: 'grid',
              gap: 3,
            }}
          >
            <span>Tinted = Answered</span>
            <span>Amber dot = Flagged</span>
          </div>
        </aside>
      </div>
    </div>
  );
}
