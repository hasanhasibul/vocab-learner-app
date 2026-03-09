import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { router } from 'expo-router';
import { WordCard } from '@/components/WordCard';
import { searchWords } from '@/utils/loadWords';
import type { WordWithLevel } from '@/types/vocabulary';
import { COLORS, SPACING, RADIUS } from '@/constants/theme';

const SEARCH_DEBOUNCE_MS = 180;

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  React.useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), SEARCH_DEBOUNCE_MS);
    return () => clearTimeout(t);
  }, [query]);

  const results = useMemo(
    () => searchWords(debouncedQuery).filter((item): item is WordWithLevel => Boolean(item?.word && item?.level)),
    [debouncedQuery]
  );

  const handleWordPress = (item: WordWithLevel) => {
    router.push({
      pathname: '/word-detail',
      params: { level: item.level, word: item.word },
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
    >
      <View style={styles.searchWrap}>
        <TextInput
          style={styles.input}
          placeholder="Search English or Bangla..."
          placeholderTextColor={COLORS.textSecondary}
          value={query}
          onChangeText={setQuery}
          autoCapitalize="none"
          autoCorrect={false}
        />
      </View>
      {query.trim() === '' ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>
            Type to search by English word or Bangla meaning
          </Text>
        </View>
      ) : results.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>No words found</Text>
        </View>
      ) : (
        <FlatList
          data={results}
          keyExtractor={(_item, index) => `search-${index}`}
          renderItem={({ item, index }) => (
            <WordCard
              word={item}
              index={index + 1}
              onPress={() => handleWordPress(item)}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  searchWrap: {
    padding: SPACING.md,
    backgroundColor: COLORS.background,
  },
  input: {
    backgroundColor: COLORS.surface,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.md,
    fontSize: 16,
    color: COLORS.text,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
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
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
});
