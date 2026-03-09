import { WordCard } from '@/components/WordCard';
import { COLORS, RADIUS, SPACING } from '@/constants/theme';
import type { Level, WordItem } from '@/types/vocabulary';
import { findWord } from '@/utils/loadWords';
import { getReadWords, parseReadKey, removeRead } from '@/utils/readWords';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type ReadWordItem = WordItem & { level: Level };

type FilterLevel = 'all' | Level;

const LEVEL_LABELS: Record<Level, string> = {
  basic: 'Basic',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};

export default function ReadWordsScreen() {
  const [items, setItems] = useState<ReadWordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterLevel>('all');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const keys = await getReadWords();
      const words: ReadWordItem[] = [];
      for (const key of keys) {
        const { level, word } = parseReadKey(key);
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

  const counts = useMemo(() => {
    const basic = items.filter((i) => i.level === 'basic').length;
    const intermediate = items.filter((i) => i.level === 'intermediate').length;
    const advanced = items.filter((i) => i.level === 'advanced').length;
    return { basic, intermediate, advanced };
  }, [items]);

  const filteredItems = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter((i) => i.level === filter);
  }, [items, filter]);

  const handleWordPress = (item: ReadWordItem) => {
    router.push({
      pathname: '/word-detail',
      params: { level: item.level, word: item.word },
    });
  };

  const handleMarkUnread = useCallback(async (item: ReadWordItem) => {
    await removeRead(item.level, item.word);
    setItems((prev) =>
      prev.filter(
        (w) =>
          !(
            w.level === item.level &&
            w.word.toLowerCase() === item.word.toLowerCase()
          )
      )
    );
  }, []);

  const filterBar = (
    <View style={styles.filterBar}>
      <TouchableOpacity
        style={[styles.filterChip, filter === 'all' && styles.filterChipActive]}
        onPress={() => setFilter('all')}
      >
        <Text
          style={[
            styles.filterChipText,
            filter === 'all' && styles.filterChipTextActive,
          ]}
        >
          All ({items.length})
        </Text>
      </TouchableOpacity>
      {(['basic', 'intermediate', 'advanced'] as const).map((level) => (
        <TouchableOpacity
          key={level}
          style={[
            styles.filterChip,
            filter === level && styles.filterChipActive,
          ]}
          onPress={() => setFilter(filter === level ? 'all' : level)}
        >
          <Text
            style={[
              styles.filterChipText,
              filter === level && styles.filterChipTextActive,
            ]}
          >
            {LEVEL_LABELS[level]} ({counts[level]})
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );

  if (items.length === 0 && !loading) {
    return (
      <View style={[styles.empty, styles.emptyCentered]}>
        <Text style={styles.emptyTitle}>No read words yet</Text>
        <Text style={styles.emptyText}>
          Mark words as read from the word list (tap the checkmark icon). They
          will appear here.
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.filterSticky}>{filterBar}</View>
      <FlatList
        data={filteredItems}
        keyExtractor={(item, index) =>
            `${item.level}-${item.word}-${index}`
          }
        renderItem={({ item, index }) => (
          <WordCard
            word={item}
            index={index + 1}
            onPress={() => handleWordPress(item)}
            banglaInitiallyHidden={true}
            isRead={true}
            onToggleRead={() => handleMarkUnread(item)}
          />
        )}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={load} />
        }
        ListEmptyComponent={
          filter !== 'all' ? (
            <View style={styles.empty}>
              <Text style={styles.emptyText}>
                No read words in {LEVEL_LABELS[filter]}.
              </Text>
            </View>
          ) : null
        }
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  filterSticky: {
    backgroundColor: COLORS.surface,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  filterBar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
    paddingHorizontal: SPACING.md,
  },
  filterChip: {
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    borderRadius: RADIUS.full,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterChipActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.text,
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  listContent: {
    paddingBottom: SPACING.xxl,
  },
  empty: {
    flex: 1,
    padding: SPACING.xl,
    alignItems: 'center',
  },
  emptyCentered: {
    justifyContent: 'center',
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
