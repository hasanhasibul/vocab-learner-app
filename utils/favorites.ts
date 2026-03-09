import type { Level } from '@/types/vocabulary';
import { storage } from './storage';

const FAVORITES_KEY = '@vocab_favorites';

export type FavoriteKey = `${Level}|${string}`;

function toKey(level: Level, word: string): FavoriteKey {
  return `${level}|${word.toLowerCase()}`;
}

export async function getFavorites(): Promise<FavoriteKey[]> {
  try {
    const raw = await storage.getItem(FAVORITES_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as FavoriteKey[];
  } catch {
    return [];
  }
}

export async function isFavorite(level: Level, word: string): Promise<boolean> {
  const keys = await getFavorites();
  return keys.includes(toKey(level, word));
}

export async function addFavorite(level: Level, word: string): Promise<void> {
  const keys = await getFavorites();
  const key = toKey(level, word);
  if (keys.includes(key)) return;
  keys.push(key);
  await storage.setItem(FAVORITES_KEY, JSON.stringify(keys));
}

export async function removeFavorite(level: Level, word: string): Promise<void> {
  let keys = await getFavorites();
  const key = toKey(level, word);
  keys = keys.filter((k) => k !== key);
  await storage.setItem(FAVORITES_KEY, JSON.stringify(keys));
}

export async function toggleFavorite(
  level: Level,
  word: string
): Promise<boolean> {
  const fav = await isFavorite(level, word);
  if (fav) {
    await removeFavorite(level, word);
    return false;
  } else {
    await addFavorite(level, word);
    return true;
  }
}

export function parseFavoriteKey(key: FavoriteKey): { level: Level; word: string } {
  const sep = key.indexOf('|');
  if (sep === -1) return { level: 'basic', word: key };
  return {
    level: key.slice(0, sep) as Level,
    word: key.slice(sep + 1),
  };
}
