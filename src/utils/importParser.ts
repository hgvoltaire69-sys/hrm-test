import { ParsedCardInput, ParsedImportResult } from '../types/reviewer';

function normalizeString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : value != null ? String(value).trim() : '';
}

function parseOptionsValue(raw: unknown): string[] | undefined {
  if (Array.isArray(raw)) {
    const cleaned = raw.map(normalizeString).filter(Boolean);
    return cleaned.length >= 2 ? cleaned : undefined;
  }
  if (typeof raw === 'string' && raw.trim()) {
    const separator = raw.includes('|') ? '|' : raw.includes(';') ? ';' : null;
    if (separator) {
      const cleaned = raw
        .split(separator)
        .map((s) => s.trim())
        .filter(Boolean);
      return cleaned.length >= 2 ? cleaned : undefined;
    }
  }
  return undefined;
}

function mapObjectToCard(obj: Record<string, unknown>): ParsedCardInput | null {
  const question = normalizeString(
    obj.question ?? obj.front ?? obj.prompt ?? obj.term ?? obj.q ?? obj.title,
  );
  const answer = normalizeString(
    obj.answer ?? obj.back ?? obj.definition ?? obj.correctAnswer ?? obj.a ?? obj.solution,
  );
  if (!question || !answer) {
    return null;
  }

  const explanation = normalizeString(obj.explanation ?? obj.rationale ?? obj.notes ?? obj.note);
  const hint = normalizeString(obj.hint ?? obj.clue);
  const tag = normalizeString(obj.tag ?? obj.topic ?? obj.category ?? obj.module);
  let options = parseOptionsValue(obj.options ?? obj.choices);

  // Support answer index if options are given and answer is 'A'/'B'/'0'/'1' etc.
  let resolvedAnswer = answer;
  if (options && options.length >= 2 && !options.includes(answer)) {
    const letterMatch = answer.match(/^[A-Da-d]$/);
    if (letterMatch) {
      const idx = letterMatch[0].toUpperCase().charCodeAt(0) - 65;
      if (options[idx]) {
        resolvedAnswer = options[idx];
      }
    } else if (/^\d+$/.test(answer)) {
      const idx = Number(answer);
      if (options[idx]) {
        resolvedAnswer = options[idx];
      }
    }
  }

  if (options && !options.includes(resolvedAnswer)) {
    options = [resolvedAnswer, ...options];
  }

  return {
    question,
    answer: resolvedAnswer,
    explanation: explanation || undefined,
    hint: hint || undefined,
    tag: tag || undefined,
    options,
  };
}

function parseJsonImport(rawText: string): ParsedImportResult | null {
  try {
    const parsed = JSON.parse(rawText);
    const warnings: string[] = [];

    if (Array.isArray(parsed)) {
      const cards: ParsedCardInput[] = [];
      parsed.forEach((item, index) => {
        if (item && typeof item === 'object') {
          const card = mapObjectToCard(item as Record<string, unknown>);
          if (card) cards.push(card);
          else warnings.push(`Skipped JSON item #${index + 1}: missing question or answer.`);
        }
      });
      return {
        cards,
        detectedFormat: 'json',
        warnings,
      };
    }

    if (parsed && typeof parsed === 'object') {
      const record = parsed as Record<string, unknown>;
      const rawCards = Array.isArray(record.cards)
        ? record.cards
        : Array.isArray(record.questions)
          ? record.questions
          : Array.isArray(record.items)
            ? record.items
            : null;

      if (rawCards) {
        const cards: ParsedCardInput[] = [];
        rawCards.forEach((item, index) => {
          if (item && typeof item === 'object') {
            const card = mapObjectToCard(item as Record<string, unknown>);
            if (card) cards.push(card);
            else warnings.push(`Skipped card #${index + 1}: missing question or answer.`);
          }
        });
        return {
          cards,
          detectedFormat: 'json',
          suggestedTitle: normalizeString(record.title ?? record.name) || undefined,
          suggestedDescription: normalizeString(record.description) || undefined,
          suggestedCategory: normalizeString(record.category ?? record.subject) || undefined,
          warnings,
        };
      }
    }
  } catch {
    return null;
  }
  return null;
}

function parseDelimitedRows(text: string, delimiter: ',' | '\t'): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (char === '"' && next === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
      continue;
    }

    if (char === '"') {
      inQuotes = true;
    } else if (char === delimiter) {
      row.push(field.trim());
      field = '';
    } else if (char === '\r' && next === '\n') {
      row.push(field.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (char === '\n' || char === '\r') {
      row.push(field.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += char;
    }
  }

  row.push(field.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function tryParseDelimited(text: string, filename?: string): ParsedImportResult | null {
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 1) return null;

  const isTsv =
    filename?.toLowerCase().endsWith('.tsv') ||
    (lines[0].includes('\t') && !lines[0].includes(','));
  const delimiter: ',' | '\t' = isTsv ? '\t' : ',';

  if (!isTsv && !lines[0].includes(',') && !filename?.toLowerCase().endsWith('.csv')) {
    return null;
  }

  const rows = parseDelimitedRows(text, delimiter);
  if (rows.length === 0) return null;

  const firstRowLower = rows[0].map((c) => c.toLowerCase().trim());
  const headerKeywords = ['question', 'front', 'prompt', 'term', 'q', 'answer', 'back', 'definition', 'a'];
  const hasHeader = firstRowLower.some((cell) => headerKeywords.includes(cell));

  const cards: ParsedCardInput[] = [];
  const warnings: string[] = [];

  if (hasHeader) {
    const headers = firstRowLower;
    for (let r = 1; r < rows.length; r++) {
      const obj: Record<string, string> = {};
      headers.forEach((h, idx) => {
        if (rows[r][idx] !== undefined) {
          obj[h] = rows[r][idx];
        }
      });
      const card = mapObjectToCard(obj);
      if (card) cards.push(card);
      else warnings.push(`Skipped row ${r + 1}: missing question or answer.`);
    }
  } else if (rows[0].length >= 2) {
    rows.forEach((cols, idx) => {
      const question = cols[0]?.trim();
      const answer = cols[1]?.trim();
      if (question && answer) {
        cards.push({
          question,
          answer,
          explanation: cols[2]?.trim() || undefined,
          tag: cols[3]?.trim() || undefined,
        });
      } else {
        warnings.push(`Skipped row ${idx + 1}: expected at least 2 columns.`);
      }
    });
  } else {
    return null;
  }

  if (cards.length === 0 && !hasHeader) return null;

  return {
    cards,
    detectedFormat: isTsv ? 'tsv' : 'csv',
    warnings,
  };
}

function tryParseStructuredQaAndMcq(text: string): ParsedImportResult | null {
  const lines = text.split(/\r?\n/);
  const cards: ParsedCardInput[] = [];
  const warnings: string[] = [];

  let currentTag: string | undefined;
  let currentQuestion = '';
  let currentAnswer = '';
  let currentExplanation = '';
  let currentHint = '';
  let currentOptions: { letter: string; text: string }[] = [];
  let mode: 'none' | 'question' | 'answer' | 'explanation' | 'hint' = 'none';

  const flushCard = () => {
    if (!currentQuestion.trim()) {
      currentOptions = [];
      currentAnswer = '';
      currentExplanation = '';
      currentHint = '';
      return;
    }

    let finalAnswer = currentAnswer.trim();
    const optionTexts = currentOptions.map((o) => o.text);

    if (optionTexts.length >= 2 && finalAnswer) {
      const letterMatch = finalAnswer.match(/^([A-Da-d])(?:[).:\s]|$)/);
      if (letterMatch) {
        const found = currentOptions.find(
          (o) => o.letter.toUpperCase() === letterMatch[1].toUpperCase(),
        );
        if (found) finalAnswer = found.text;
      }
    }

    if (finalAnswer) {
      cards.push({
        question: currentQuestion.trim(),
        answer: finalAnswer,
        explanation: currentExplanation.trim() || undefined,
        hint: currentHint.trim() || undefined,
        tag: currentTag,
        options: optionTexts.length >= 2 ? optionTexts : undefined,
      });
    } else {
      warnings.push(`Skipped incomplete question: "${currentQuestion.trim().slice(0, 48)}..."`);
    }

    currentQuestion = '';
    currentAnswer = '';
    currentExplanation = '';
    currentHint = '';
    currentOptions = [];
    mode = 'none';
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      if (mode === 'answer' && currentAnswer) {
        flushCard();
      }
      continue;
    }

    const headingMatch = line.match(/^#{1,3}\s+(.+)$/);
    if (headingMatch && !/^#{1,3}\s*Q(?:uestion)?\b/i.test(line)) {
      flushCard();
      currentTag = headingMatch[1].trim();
      continue;
    }

    const qPrefixMatch = line.match(/^(?:Q(?:\d+)?[:.)]|Question\s*\d*[:.)]|\d+[.)])\s+(.+)$/i);
    if (qPrefixMatch) {
      flushCard();
      currentQuestion = qPrefixMatch[1].trim();
      mode = 'question';
      continue;
    }

    const optMatch = line.match(/^([A-Da-d])[).:]\s+(.+)$/);
    if (optMatch && currentQuestion) {
      currentOptions.push({ letter: optMatch[1].toUpperCase(), text: optMatch[2].trim() });
      mode = 'question';
      continue;
    }

    const aMatch = line.match(/^(?:A(?:ns(?:wer)?)?|Correct(?:\s+Answer)?)[:.]\s*(.+)$/i);
    if (aMatch && currentQuestion) {
      currentAnswer = aMatch[1].trim();
      mode = 'answer';
      continue;
    }

    const expMatch = line.match(/^(?:Explanation|Rationale|Note)[:.]\s*(.+)$/i);
    if (expMatch && currentQuestion) {
      currentExplanation = expMatch[1].trim();
      mode = 'explanation';
      continue;
    }

    const hintMatch = line.match(/^(?:Hint|Clue|Tip)[:.]\s*(.+)$/i);
    if (hintMatch && currentQuestion) {
      currentHint = hintMatch[1].trim();
      mode = 'hint';
      continue;
    }

    // Continuation lines
    if (mode === 'question') currentQuestion += ` ${line}`;
    else if (mode === 'answer') currentAnswer += ` ${line}`;
    else if (mode === 'explanation') currentExplanation += ` ${line}`;
    else if (mode === 'hint') currentHint += ` ${line}`;
  }

  flushCard();

  if (cards.length > 0) {
    return {
      cards,
      detectedFormat: 'markdown-qa',
      warnings,
    };
  }
  return null;
}

function tryParseTextPairs(text: string): ParsedImportResult | null {
  const lines = text.split(/\r?\n/);
  const cards: ParsedCardInput[] = [];
  const warnings: string[] = [];
  let currentTag: string | undefined;

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) return;

    const headingMatch = line.match(/^#{1,3}\s+(.+)$/);
    if (headingMatch) {
      currentTag = headingMatch[1].trim();
      return;
    }

    const cleanLine = line.replace(/^[-*•]\s+/, '');
    const pairMatch =
      cleanLine.match(/^(.+?)\s*::\s*(.+)$/) ||
      cleanLine.match(/^(.+?)\s+—\s+(.+)$/) ||
      cleanLine.match(/^(.+?)\s+-\s+(.+)$/) ||
      cleanLine.match(/^(.+?)\s*:\s+(.+)$/);

    if (pairMatch && pairMatch[1].trim() && pairMatch[2].trim()) {
      cards.push({
        question: pairMatch[1].trim(),
        answer: pairMatch[2].trim(),
        tag: currentTag,
      });
    } else {
      warnings.push(`Line ${index + 1} could not be parsed as a Q&A pair.`);
    }
  });

  if (cards.length > 0) {
    return {
      cards,
      detectedFormat: 'text-pairs',
      warnings,
    };
  }
  return null;
}

export function parseReviewerImport(rawText: string, filename?: string): ParsedImportResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return {
      cards: [],
      detectedFormat: 'unknown',
      warnings: ['No content provided. Paste reviewer text or upload a file.'],
    };
  }

  const baseName = filename
    ? filename.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').trim()
    : undefined;

  // 1. JSON
  if (trimmed.startsWith('[') || trimmed.startsWith('{') || filename?.toLowerCase().endsWith('.json')) {
    const jsonResult = parseJsonImport(trimmed);
    if (jsonResult) {
      return {
        ...jsonResult,
        suggestedTitle: jsonResult.suggestedTitle ?? baseName,
      };
    }
  }

  // 2. Structured Q&A / MCQ blocks (try before CSV because questions often contain commas)
  const qaResult = tryParseStructuredQaAndMcq(trimmed);
  if (qaResult && qaResult.cards.length > 0) {
    return {
      ...qaResult,
      suggestedTitle: baseName,
    };
  }

  // 3. CSV / TSV
  const delimitedResult = tryParseDelimited(trimmed, filename);
  if (delimitedResult && delimitedResult.cards.length > 0) {
    return {
      ...delimitedResult,
      suggestedTitle: baseName,
    };
  }

  // 4. Plain text Term :: Definition / Term - Definition / Term: Definition
  const pairResult = tryParseTextPairs(trimmed);
  if (pairResult && pairResult.cards.length > 0) {
    return {
      ...pairResult,
      suggestedTitle: baseName,
    };
  }

  return {
    cards: [],
    detectedFormat: 'unknown',
    warnings: [
      'Could not detect cards automatically. Try JSON, CSV (question,answer), "Q: ... A: ...", or "Term :: Definition" format.',
    ],
  };
}
