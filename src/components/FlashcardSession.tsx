import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  RefreshCw,
  RotateCcw,
  Shuffle,
} from 'lucide-react';
import { Deck, ReviewCard } from '../types/reviewer';
import { filterCardsByCriterion, shuffleArray } from '../utils/quizGenerator';

interface FlashcardSessionProps {
  decks: Deck[];
  deck: Deck;
  onSelectDeck: (deckId: string) => void;
  onToggleBookmark: (deckId: string, cardId: string) => void;
  onSwitchToTest: (deckId: string) => void;
}

export function FlashcardSession({
  decks,
  deck,
  onSelectDeck,
  onToggleBookmark,
  onSwitchToTest,
}: FlashcardSessionProps) {
  const [filter, setFilter] = useState<string>('all');
  const [shuffledIds, setShuffledIds] = useState<string[] | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [roundComplete, setRoundComplete] = useState(false);

  const tags = useMemo(
    () => Array.from(new Set(deck.cards.map((c) => c.tag).filter(Boolean))) as string[],
    [deck.cards],
  );

  const filteredCards = useMemo(() => {
    const base = filterCardsByCriterion(deck.cards, filter);
    if (!shuffledIds) return base;
    const byId = new Map(base.map((c) => [c.id, c]));
    const ordered = shuffledIds.map((id) => byId.get(id)).filter(Boolean) as ReviewCard[];
    const seen = new Set(ordered.map((c) => c.id));
    return [...ordered, ...base.filter((c) => !seen.has(c.id))];
  }, [deck.cards, filter, shuffledIds]);

  const currentCard = filteredCards[currentIndex];

  useEffect(() => {
    setFilter('all');
    setShuffledIds(null);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setRoundComplete(false);
  }, [deck.id]);

  const handleFilterChange = (nextFilter: string) => {
    setFilter(nextFilter);
    setShuffledIds(null);
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setRoundComplete(false);
  };

  const handleShuffle = () => {
    const base = filterCardsByCriterion(deck.cards, filter);
    setShuffledIds(shuffleArray(base).map((c) => c.id));
    setCurrentIndex(0);
    setIsFlipped(false);
    setShowHint(false);
    setRoundComplete(false);
  };

  const goToIndex = useCallback(
    (next: number) => {
      if (next < 0) return;
      if (next >= filteredCards.length) {
        setRoundComplete(true);
        return;
      }
      setCurrentIndex(next);
      setIsFlipped(false);
      setShowHint(false);
    },
    [filteredCards.length],
  );

  if (filteredCards.length === 0) {
    return (
      <div className="flashcard-stage-wrap">
        <div className="toolbar-row">
          <select
            className="select"
            value={deck.id}
            onChange={(e) => onSelectDeck(e.target.value)}
            aria-label="Choose topic deck"
          >
            {decks.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </select>

          <select
            className="select"
            value={filter}
            onChange={(e) => handleFilterChange(e.target.value)}
            aria-label="Filter flashcards"
          >
            <option value="all">All Cards ({deck.cards.length})</option>
            <option value="bookmarked">Bookmarked Only</option>
            {tags.map((t) => (
              <option key={t} value={`tag:${t}`}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="panel" style={{ padding: 36, textAlign: 'center' }}>
          <h3 style={{ marginTop: 0 }}>No cards match this filter</h3>
          <p style={{ color: 'var(--text-secondary)' }}>
            Tap below to return to all cards in this topic.
          </p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => handleFilterChange('all')}
          >
            Show All Cards
          </button>
        </div>
      </div>
    );
  }

  if (roundComplete) {
    return (
      <div className="flashcard-stage-wrap">
        <div className="panel" style={{ padding: 32, textAlign: 'center' }}>
          <div
            className="stat-icon"
            style={{
              background: 'var(--bg-success-soft)',
              color: 'var(--success)',
              margin: '0 auto 14px',
              width: 52,
              height: 52,
            }}
          >
            <CheckCircle2 size={26} />
          </div>
          <h2 className="section-title">End of Deck Reached</h2>
          <p className="section-subtitle" style={{ marginBottom: 24 }}>
            You went through {filteredCards.length} card{filteredCards.length === 1 ? '' : 's'} in{' '}
            <strong>{deck.title}</strong>.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setCurrentIndex(0);
                setIsFlipped(false);
                setShowHint(false);
                setRoundComplete(false);
              }}
            >
              <RotateCcw size={16} />
              <span>Start Over</span>
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onSwitchToTest(deck.id)}
            >
              <span>Test This Topic</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const keyPointText =
    currentCard.keyPoint ?? currentCard.hint?.replace(/^Key point:\s*/i, '');

  return (
    <div className="flashcard-stage-wrap">
      <div className="toolbar-row">
        <div style={{ flex: '1 1 240px' }}>
          <select
            className="select"
            value={deck.id}
            onChange={(e) => onSelectDeck(e.target.value)}
            aria-label="Choose topic deck"
          >
            {decks.map((d) => (
              <option key={d.id} value={d.id}>
                {d.title}
              </option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <select
            className="select"
            style={{ width: 'auto', minWidth: 140 }}
            value={filter}
            onChange={(e) => handleFilterChange(e.target.value)}
            aria-label="Filter flashcards"
          >
            <option value="all">All ({deck.cards.length})</option>
            <option value="bookmarked">Bookmarked</option>
            {tags.map((t) => (
              <option key={t} value={`tag:${t}`}>
                {t}
              </option>
            ))}
          </select>

          <button type="button" className="btn btn-secondary" onClick={handleShuffle}>
            <Shuffle size={15} />
            <span>Shuffle</span>
          </button>
        </div>
      </div>

      {/* Card counter */}
      <div
        style={{
          fontSize: '0.82rem',
          color: 'var(--text-secondary)',
          marginBottom: 8,
        }}
      >
        Card <strong>{currentIndex + 1}</strong> of {filteredCards.length}
      </div>

      {/* Fixed-Size 3D Flip Card (Zero resize, zero mangled text on iOS/Android) */}
      <div key={currentCard.id} className="flip-card-scene card-enter">
        <div
          className={`flip-card-inner ${isFlipped ? 'is-flipped' : ''}`}
          onClick={() => setIsFlipped((f) => !f)}
          role="button"
          tabIndex={0}
          aria-label={
            isFlipped
              ? 'Showing answer. Tap card to show question.'
              : 'Showing question. Tap card to reveal answer.'
          }
        >
          {/* FRONT FACE */}
          <div className="panel flip-card-face front">
            <div className="study-card-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span className="pill pill-neutral">Question</span>
                {currentCard.tag && <span className="pill pill-accent">{currentCard.tag}</span>}
              </div>

              <button
                type="button"
                className="btn btn-ghost btn-icon"
                aria-label={currentCard.bookmarked ? 'Remove bookmark' : 'Bookmark card'}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleBookmark(deck.id, currentCard.id);
                }}
              >
                <Bookmark
                  size={18}
                  fill={currentCard.bookmarked ? 'var(--warning)' : 'none'}
                  color={currentCard.bookmarked ? 'var(--warning)' : 'currentColor'}
                />
              </button>
            </div>

            <div className="flip-card-scroll">
              <div className="flashcard-question">{currentCard.question}</div>

              {showHint && keyPointText && (
                <div className="cue-box yellow gentle-reveal" onClick={(e) => e.stopPropagation()}>
                  <span className="cue-label">
                    <mark className="hl-yellow">Key Point Hint</mark>
                  </span>
                  <div>{keyPointText}</div>
                </div>
              )}
            </div>

            <div className="study-card-footer">
              <div>
                {keyPointText && (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowHint((h) => !h);
                    }}
                  >
                    <Lightbulb size={15} />
                    <span>{showHint ? 'Hide Key Point' : 'Key Point Hint'}</span>
                  </button>
                )}
              </div>
              <span className="tap-cue">
                <RefreshCw size={13} /> Tap card to flip
              </span>
            </div>
          </div>

          {/* BACK FACE */}
          <div className="panel flip-card-face back">
            <div className="study-card-top">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span className="pill pill-success">Answer</span>
                {currentCard.tag && <span className="pill pill-accent">{currentCard.tag}</span>}
              </div>

              <button
                type="button"
                className="btn btn-ghost btn-icon"
                aria-label={currentCard.bookmarked ? 'Remove bookmark' : 'Bookmark card'}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleBookmark(deck.id, currentCard.id);
                }}
              >
                <Bookmark
                  size={18}
                  fill={currentCard.bookmarked ? 'var(--warning)' : 'none'}
                  color={currentCard.bookmarked ? 'var(--warning)' : 'currentColor'}
                />
              </button>
            </div>

            <div className="flip-card-scroll">
              <div className="flashcard-answer">{currentCard.answer}</div>

              {keyPointText && (
                <div className="cue-box yellow" onClick={(e) => e.stopPropagation()}>
                  <span className="cue-label">
                    <mark className="hl-yellow">Yellow Highlight · Key Point</mark>
                  </span>
                  <div style={{ fontWeight: 600 }}>{keyPointText}</div>
                </div>
              )}

              {currentCard.greenMemorize && currentCard.greenMemorize.length > 0 && (
                <div className="cue-box green" onClick={(e) => e.stopPropagation()}>
                  <span className="cue-label">
                    <mark className="hl-green">Green Highlight · Numbers &amp; Laws</mark>
                  </span>
                  <div className="green-chip-row">
                    {currentCard.greenMemorize.map((g) => (
                      <mark key={g} className="hl-green">
                        {g}
                      </mark>
                    ))}
                  </div>
                </div>
              )}

              {currentCard.explanation && (
                <div className="flashcard-rationale" onClick={(e) => e.stopPropagation()}>
                  <strong>Added details:</strong> {currentCard.explanation}
                </div>
              )}
            </div>

            <div className="study-card-footer" style={{ justifyContent: 'center' }}>
              <span className="tap-cue">
                <RefreshCw size={13} /> Tap card to flip back
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Clean Navigation Row (No Mastery/Progress Rating) */}
      <div className="nav-action-row">
        <button
          type="button"
          className="btn btn-secondary"
          disabled={currentIndex === 0}
          onClick={() => goToIndex(currentIndex - 1)}
        >
          <ArrowLeft size={16} />
          <span>Previous</span>
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => setIsFlipped((f) => !f)}
        >
          <RefreshCw size={15} />
          <span>{isFlipped ? 'Show Question' : 'Reveal Answer'}</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => goToIndex(currentIndex + 1)}
        >
          <span>{currentIndex + 1 >= filteredCards.length ? 'Finish' : 'Next'}</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
