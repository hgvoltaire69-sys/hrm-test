import { useEffect, useMemo, useState } from 'react';
import { FlashcardSession } from './components/FlashcardSession';
import { Header } from './components/Header';
import { HomeHub } from './components/HomeHub';
import { TestSession } from './components/TestSession';
import { SAMPLE_DECKS } from './data/sampleDecks';
import { AppView, Deck, ExamMode, TestType } from './types/reviewer';

export function App() {
  const [decks, setDecks] = useState<Deck[]>(SAMPLE_DECKS);
  const [selectedScopeId, setSelectedScopeId] = useState<string | null>(null);
  const [activeView, setActiveView] = useState<AppView>('home');
  const [introSeen, setIntroSeen] = useState(false);

  const [testLaunchConfig, setTestLaunchConfig] = useState<{
    testType: TestType;
    mode: ExamMode;
    scopeDeckId: string;
    autoStartToken?: number;
  }>({
    testType: 'mixed',
    mode: 'practice',
    scopeDeckId: 'all',
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'light');
  }, []);

  const allCombinedDeck: Deck = useMemo(
    () => ({
      id: 'all',
      title: 'All Topics (Topics 5–8 + Quick-Recall)',
      description: 'Combined flashcards across all topics and the Quick-Recall Table.',
      category: 'Full Coverage',
      createdAt: '2026-12-08T00:00:00.000Z',
      updatedAt: '2026-12-08T00:00:00.000Z',
      cards: decks.flatMap((d) => d.cards),
    }),
    [decks],
  );

  const activeFlashcardDeck =
    selectedScopeId === 'all'
      ? allCombinedDeck
      : decks.find((d) => d.id === selectedScopeId) ?? decks[0];

  const handleStartTest = (options: {
    testType: TestType;
    mode: ExamMode;
    scopeDeckId: string;
  }) => {
    setSelectedScopeId(options.scopeDeckId);
    setTestLaunchConfig({
      ...options,
      autoStartToken: Date.now(),
    });
    setActiveView('test');
  };

  const handleStartFlashcards = (scopeDeckId: string) => {
    setSelectedScopeId(scopeDeckId);
    setActiveView('flashcards');
  };

  const handleToggleBookmark = (_deckId: string, cardId: string) => {
    setDecks((prev) =>
      prev.map((deck) => ({
        ...deck,
        cards: deck.cards.map((c) =>
          c.id === cardId ? { ...c, bookmarked: !c.bookmarked } : c,
        ),
      })),
    );
  };

  const headerSubtitle =
    activeView === 'flashcards'
      ? activeFlashcardDeck.title
      : selectedScopeId === 'all'
        ? 'All Topics'
        : decks.find((d) => d.id === selectedScopeId)?.title;

  return (
    <div className="app-shell">
      <Header
        activeView={activeView}
        subtitle={headerSubtitle}
        onBackHome={() => setActiveView('home')}
      />

      <main className="main-content">
        {activeView === 'home' && (
          <HomeHub
            decks={decks}
            skipIntro={introSeen}
            initialScopeId={selectedScopeId}
            onStartTest={handleStartTest}
            onStartFlashcards={handleStartFlashcards}
            onIntroFinished={() => setIntroSeen(true)}
          />
        )}

        {activeView === 'test' && (
          <TestSession
            decks={decks}
            initialConfig={testLaunchConfig}
            onGoHome={() => setActiveView('home')}
          />
        )}

        {activeView === 'flashcards' && (
          <FlashcardSession
            decks={[...decks, allCombinedDeck]}
            deck={activeFlashcardDeck}
            onSelectDeck={(id) => setSelectedScopeId(id)}
            onToggleBookmark={handleToggleBookmark}
            onSwitchToTest={(deckId) =>
              handleStartTest({
                testType: 'mixed',
                mode: 'practice',
                scopeDeckId: deckId,
              })
            }
          />
        )}
      </main>
    </div>
  );
}

export default App;
