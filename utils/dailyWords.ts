import type { WordWithLevel } from '@/types/vocabulary';
import { getAllWords } from './loadWords';
import { storage } from './storage';

const DAILY_WORDS_KEY = '@vocab_daily_words';
const DAILY_WORDS_DATE_KEY = '@vocab_daily_words_date';
const DAILY_COUNT = 5;

function getTodayDateString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getRandomIndices(max: number, count: number): number[] {
  const indices: number[] = [];
  const pool = Array.from({ length: max }, (_, i) => i);
  for (let i = 0; i < count && pool.length > 0; i++) {
    const idx = Math.floor(Math.random() * pool.length);
    indices.push(pool[idx]!);
    pool.splice(idx, 1);
  }
  return indices;
}

export async function getDailyWords(): Promise<WordWithLevel[]> {
  const today = getTodayDateString();
  try {
    const storedDate = await storage.getItem(DAILY_WORDS_DATE_KEY);
    if (storedDate === today) {
      const stored = await storage.getItem(DAILY_WORDS_KEY);
      if (stored) {
        return JSON.parse(stored) as WordWithLevel[];
      }
    }
  } catch {
    // ignore
  }

  const all = getAllWords();
  const count = Math.min(DAILY_COUNT, all.length);
  const indices = getRandomIndices(all.length, count);
  const words = indices.map((i) => all[i]!).filter(Boolean);

  try {
    await storage.setItem(DAILY_WORDS_DATE_KEY, today);
    await storage.setItem(DAILY_WORDS_KEY, JSON.stringify(words));
  } catch {
    // ignore
  }
  return words;
}
