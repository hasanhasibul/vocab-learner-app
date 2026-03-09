import type { Level, WordItem, WordWithLevel } from '@/types/vocabulary';

const WORDS_DATA = require('../assets/data/600-words.json') as WordWithLevel[];

let cachedAll: WordWithLevel[] | null = null;

function getAllWordsUncached(): WordWithLevel[] {
  if (cachedAll === null) {
    cachedAll = WORDS_DATA;
  }
  return cachedAll;
}

export function getWordsByLevel(level: Level): WordWithLevel[] {
  return getAllWordsUncached().filter((w) => w.level === level);
}

export function getAllWords(): WordWithLevel[] {
  return getAllWordsUncached();
}

export function findWord(level: Level, word: string): WordWithLevel | undefined {
  return getAllWordsUncached().find(
    (w) => w.level === level && w.word.toLowerCase() === word.toLowerCase()
  );
}

export function searchWords(query: string, limit = 50): WordWithLevel[] {
  const all = getAllWordsUncached();
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const banglaRaw = query.trim();
  const out: WordWithLevel[] = [];
  for (let i = 0; i < all.length && out.length < limit; i++) {
    const item = all[i];
    if (!item || typeof item.word !== 'string') continue;
    const wordLower = item.word.toLowerCase();
    if (wordLower.includes(q)) {
      out.push(item);
      continue;
    }
    const bangla = item.bangla ?? [];
    if (bangla.length && banglaRaw.length > 0) {
      let found = false;
      for (let j = 0; j < bangla.length; j++) {
        if (bangla[j]?.includes(banglaRaw)) {
          found = true;
          break;
        }
      }
      if (found) {
        out.push(item);
        continue;
      }
    }
    const synonyms = item.synonyms ?? [];
    for (let j = 0; j < synonyms.length; j++) {
      const s = synonyms[j];
      if (typeof s === 'string' && s.toLowerCase().includes(q)) {
        out.push(item);
        break;
      }
    }
  }
  return out;
}
