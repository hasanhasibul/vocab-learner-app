import type { Level } from '@/types/vocabulary';
import { storage } from './storage';

const READ_WORDS_KEY = '@vocab_read_words';

export type ReadKey = `${Level}|${string}`;

function toKey(level: Level, word: string): ReadKey {
  return `${level}|${word.toLowerCase()}`;
}

export async function getReadWords(): Promise<ReadKey[]> {
  try {
    const raw = await storage.getItem(READ_WORDS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as ReadKey[];
  } catch {
    return [];
  }
}

export async function isRead(level: Level, word: string): Promise<boolean> {
  const keys = await getReadWords();
  return keys.includes(toKey(level, word));
}

export async function addRead(level: Level, word: string): Promise<void> {
  const keys = await getReadWords();
  const key = toKey(level, word);
  if (keys.includes(key)) return;
  keys.push(key);
  await storage.setItem(READ_WORDS_KEY, JSON.stringify(keys));
}

export async function removeRead(level: Level, word: string): Promise<void> {
  let keys = await getReadWords();
  const key = toKey(level, word);
  keys = keys.filter((k) => k !== key);
  await storage.setItem(READ_WORDS_KEY, JSON.stringify(keys));
}

export async function toggleRead(
  level: Level,
  word: string
): Promise<boolean> {
  const read = await isRead(level, word);
  if (read) {
    await removeRead(level, word);
    return false;
  } else {
    await addRead(level, word);
    return true;
  }
}

export function parseReadKey(key: ReadKey): { level: Level; word: string } {
  const sep = key.indexOf('|');
  if (sep === -1) return { level: 'basic', word: key };
  return {
    level: key.slice(0, sep) as Level,
    word: key.slice(sep + 1),
  };
}
