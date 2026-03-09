import React, { useState, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet, RefreshControl } from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { WordCard } from '@/components/WordCard';
import { getFavorites, parseFavoriteKey } from '@/utils/favorites';
import { findWord } from '@/utils/loadWords';
import type { Level } from '@/types/vocabulary';
import type { WordItem } from '@/types/vocabulary';
import { COLORS, SPACING } from '@/constants/theme';

type FavoriteWord = WordItem & { level: Level };

export default function FavoritesScreen() {
  const [items, setItems] = useState<FavoriteWord[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const keys = await getFavorites();
      const words: FavoriteWord[] = [];
      for (const key of keys) {
        const { level, word } = parseFavoriteKey(key);
        const found = findWord(level, word);
        if (found) words.push({ ...found, level });
      }
      setItems(words);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const handleWordPress = (item: FavoriteWord) => {
    router.push({
      pathname: '/word-detail',
      params: { level: item.level, word: item.word },
    });
  };

  if (items.length === 0 && !loading) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyTitle}>No favorites yet</Text>
        <Text style={styles.emptyText}>
          Tap the heart on any word to save it here.
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      data={items}
      keyExtractor={(item, index) =>
            `${item.level}-${item.word}-${index}`
          }
      renderItem={({ item, index }) => (
        <WordCard
          word={item}
          index={index + 1}
          onPress={() => handleWordPress(item)}
        />
      )}
      contentContainerStyle={styles.listContent}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={load} />
      }
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  listContent: {
    paddingVertical: SPACING.sm,
    paddingBottom: SPACING.xxl,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
