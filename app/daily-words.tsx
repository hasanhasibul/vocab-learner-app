import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { router } from 'expo-router';
import { WordCard } from '@/components/WordCard';
import { getDailyWords } from '@/utils/dailyWords';
import type { WordWithLevel } from '@/types/vocabulary';
import { COLORS, SPACING } from '@/constants/theme';

export default function DailyWordsScreen() {
  const [words, setWords] = useState<WordWithLevel[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const list = await getDailyWords();
      setWords(list);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleWordPress = (item: WordWithLevel) => {
    router.push({
      pathname: '/word-detail',
      params: { level: item.level, word: item.word },
    });
  };

  if (loading && words.length === 0) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (words.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No daily words available.</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={words}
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
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={styles.headerText}>
            Your 5 words for today. Same set until tomorrow.
          </Text>
        </View>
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: SPACING.xl,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  header: {
    paddingHorizontal: SPACING.md,
    paddingBottom: SPACING.md,
  },
  headerText: {
    fontSize: 15,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
