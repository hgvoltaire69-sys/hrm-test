import { SAMPLE_DECKS } from '../data/sampleDecks';
import { Deck, StudyStats, ThemeMode } from '../types/reviewer';

const DECKS_KEY = 'reviselab_decks_v2';
const STATS_KEY = 'reviselab_stats_v2';
const THEME_KEY = 'reviselab_theme_v1';
const ACTIVE_DECK_KEY = 'reviselab_active_deck_v2';

export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultStats(): StudyStats {
  return {
    cardsReviewedToday: 0,
    lastStudyDate: getTodayIsoDate(),
    streakDays: 1,
    quizHistory: [],
  };
}

export function loadDecks(): Deck[] {
  try {
    const raw = localStorage.getItem(DECKS_KEY);
    if (!raw) return SAMPLE_DECKS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : SAMPLE_DECKS;
  } catch {
    return SAMPLE_DECKS;
  }
}

export function saveDecks(decks: Deck[]): void {
  try {
    localStorage.setItem(DECKS_KEY, JSON.stringify(decks));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadStats(): StudyStats {
  try {
    const raw = localStorage.getItem(STATS_KEY);
    if (!raw) return getDefaultStats();
    const parsed = JSON.parse(raw) as StudyStats;
    const today = getTodayIsoDate();

    if (parsed.lastStudyDate !== today) {
      const prev = new Date(`${parsed.lastStudyDate}T00:00:00`);
      const curr = new Date(`${today}T00:00:00`);
      const diffDays = Math.round((curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
      return {
        ...parsed,
        cardsReviewedToday: 0,
        lastStudyDate: today,
        streakDays: diffDays === 1 ? parsed.streakDays + 1 : 1,
      };
    }

    return parsed;
  } catch {
    return getDefaultStats();
  }
}

export function saveStats(stats: StudyStats): void {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(stats));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

export function saveTheme(theme: ThemeMode): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function loadActiveDeckId(decks: Deck[]): string {
  try {
    const saved = localStorage.getItem(ACTIVE_DECK_KEY);
    if (saved && decks.some((d) => d.id === saved)) return saved;
  } catch {
    // ignore
  }
  return decks[0]?.id ?? '';
}

export function saveActiveDeckId(deckId: string): void {
  try {
    localStorage.setItem(ACTIVE_DECK_KEY, deckId);
  } catch {
    // ignore
  }
}

export function exportDeckAsJson(deck: Deck): void {
  const payload = {
    title: deck.title,
    description: deck.description,
    category: deck.category,
    cards: deck.cards.map((c) => ({
      question: c.question,
      answer: c.answer,
      explanation: c.explanation,
      hint: c.hint,
      tag: c.tag,
      options: c.options,
    })),
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${deck.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function downloadImportTemplate(format: 'json' | 'csv'): void {
  const content =
    format === 'json'
      ? JSON.stringify(
          {
            title: 'HRM with Labor Relations Custom Deck',
            category: 'Topics 5–8',
            description: 'Custom reviewer deck',
            cards: [
              {
                tag: 'Topic 5 · PD 851',
                question: 'When is 13th month pay due each year under PD 851?',
                answer: 'On or before December 24 every year.',
                hint: 'Paid before Christmas; equals 1/12 of total basic salary.',
                explanation: 'Covers rank-and-file employees who worked at least 1 month in the calendar year.',
                options: [
                  'On or before December 24 every year.',
                  'On or before December 31 every year.',
                  'Every June 30 and December 31.',
                  'Within 30 days after fiscal year-end.',
                ],
              },
            ],
          },
          null,
          2,
        )
      : [
          'question,answer,explanation,hint,tag,options',
          '"When is 13th month pay due each year under PD 851?","On or before December 24 every year.","Covers rank-and-file who worked at least 1 month.","1/12 of total basic salary.","Topic 5","On or before December 24 every year.|On or before December 31 every year.|Every June 30.|Within 30 days after year-end."',
        ].join('\n');

  const blob = new Blob([content], {
    type: format === 'json' ? 'application/json' : 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `reviselab-template.${format}`;
  a.click();
  URL.revokeObjectURL(url);
}
