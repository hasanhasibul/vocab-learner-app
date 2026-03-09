import AsyncStorage from '@react-native-async-storage/async-storage';

const memoryFallback = new Map<string, string>();

async function getItem(key: string): Promise<string | null> {
  const fromMemory = () => memoryFallback.get(key) ?? null;
  try {
    const value = await AsyncStorage.getItem(key);
    return value ?? fromMemory();
  } catch {
    return fromMemory();
  }
}

async function setItem(key: string, value: string): Promise<void> {
  memoryFallback.set(key, value);
  try {
    await AsyncStorage.setItem(key, value);
  } catch {
    // Native module null (e.g. web) — data already in memory fallback
  }
}

/** Safe storage: uses AsyncStorage when available, in-memory fallback when native module is null (e.g. web). */
export const storage = {
  getItem,
  setItem,
};
