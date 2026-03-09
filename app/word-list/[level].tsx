import { WordCard } from '@/components/WordCard';
import { COLORS, RADIUS, SHADOWS, SPACING } from '@/constants/theme';
import type { Level } from '@/types/vocabulary';
import { getWordsByLevel } from '@/utils/loadWords';
import { addRead, getReadWords } from '@/utils/readWords';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function WordListScreen() {
  const params = useLocalSearchParams<{ level: string }>();
  const level = (params.level ?? 'basic') as Level;

  const [readSet, setReadSet] = useState<Set<string>>(new Set());
  const [refreshing, setRefreshing] = useState(false);

  const loadReadSet = useCallback(async () => {
    const keys = await getReadWords();
    const set = new Set(
      keys
        .filter((k) => k.startsWith(`${level}|`))
        .map((k) => k.slice(level.length + 1).toLowerCase())
    );
    setReadSet(set);
  }, [level]);

  const allWords = useMemo(() => getWordsByLevel(level), [level]);
  const words = useMemo(
    () => allWords.filter((w) => !readSet.has(w.word.toLowerCase())),
    [allWords, readSet]
  );

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await loadReadSet();
    setRefreshing(false);
  }, [loadReadSet]);

  React.useEffect(() => {
    loadReadSet();
  }, [loadReadSet]);

  const handleWordPress = (word: string) => {
    router.push({
      pathname: '/word-detail',
      params: { level, word },
    });
  };

  const handleMarkRead = useCallback(
    async (word: string) => {
      await addRead(level, word);
      setReadSet((prev) => new Set(prev).add(word.toLowerCase()));
    },
    [level]
  );

  const total = allWords.length;
  const readCount = readSet.size;
  const unreadCount = words.length;

  const statsHeader = (
    <View style={styles.statsRow}>
      <View style={[styles.statsCard, styles.statsCardTotal]}>
        <Text style={[styles.statsItemLabel, styles.statsTotal]}>Total Words</Text>
        <Text style={[styles.statsItemValue, styles.statsTotal]}>{String(total)}</Text>
      </View>
      <TouchableOpacity
        style={[styles.statsCard, styles.statsCardRead]}
        onPress={() => router.push('/read-words')}
        activeOpacity={0.8}
      >
        <Text style={[styles.statsItemLabel, styles.statsRead]}>Read</Text>
        <Text style={[styles.statsItemValue, styles.statsRead]}>{String(readCount)}</Text>
      </TouchableOpacity>
      <View style={[styles.statsCard, styles.statsCardUnread]}>
        <Text style={[styles.statsItemLabel, styles.statsUnread]}>Unread</Text>
        <Text style={[styles.statsItemValue, styles.statsUnread]}>{String(unreadCount)}</Text>
      </View>
    </View>
  );

  if (words.length === 0 && !refreshing) {
    return (
      <View style={styles.container}>
        <View style={styles.statsSticky}>{statsHeader}</View>
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            {readSet.size === 0
              ? 'No words in this level.'
              : "You've marked all words in this level as read. Great job!"}
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.statsSticky}>{statsHeader}</View>
      <FlatList
        data={words}
        keyExtractor={(item, index) => item?.id?.toString() ?? index.toString()}
        renderItem={({ item, index }) => (
          <WordCard
            word={item}
            index={index + 1}
            onPress={() => handleWordPress(item.word)}
            isRead={false}
            onToggleRead={() => handleMarkRead(item.word)}
          />
        )}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} />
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
  statsSticky: {
    backgroundColor: COLORS.surface,
    paddingTop: SPACING.md,
    paddingBottom: SPACING.sm,
  },
  listContent: {
    paddingBottom: SPACING.xxl,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACING.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.sm,
    backgroundColor: COLORS.card,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    borderRadius: RADIUS.md,
    ...SHADOWS.sm,
  },
  statsCard: {
    flex: 1,
    minWidth: 0,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.sm,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    borderColor: COLORS.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsCardTotal: {
    backgroundColor: '#E3F2FD',
  },
  statsCardRead: {
    backgroundColor: '#E8F5E9',
  },
  statsCardUnread: {
    backgroundColor: '#F3E5F5',
  },
  statsItemLabel: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 2,
    textAlign: 'center',
  },
  statsItemValue: {
    fontSize: 22,
    fontWeight: '800',
    textAlign: 'center',
    minHeight: 28,
  },
  statsTotal: {
    color: '#1565C0',
  },
  statsRead: {
    color: COLORS.success,
  },
  statsUnread: {
    color: '#6A1B9A',
  },
  empty: {
    flex: 1,
    padding: SPACING.lg,
    paddingTop: SPACING.md,
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: SPACING.lg,
  },
});
