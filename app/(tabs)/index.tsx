import { LevelCard } from '@/components/LevelCard';
import { COLORS, SPACING } from '@/constants/theme';
import { getWordsByLevel } from '@/utils/loadWords';
import { router } from 'expo-router';
import React, { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  const counts = useMemo(() => ({
    basic: getWordsByLevel('basic').length,
    intermediate: getWordsByLevel('intermediate').length,
    advanced: getWordsByLevel('advanced').length,
  }), []);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={styles.title}>vocab Learners</Text>
        <Text style={styles.subtitle}>
          Learn English vocabulary for Bangla speakers. Start with a level or try today's words.
        </Text>
      </View>

      <LevelCard
        title="Basic Vocabulary"
        subtitle={`${counts.basic} essential words`}
        color={COLORS.basic}
        onPress={() => router.push('/word-list/basic')}
        style={styles.card}
      />
      <LevelCard
        title="Intermediate Vocabulary"
        subtitle={`${counts.intermediate} mid-level words`}
        color={COLORS.intermediate}
        onPress={() => router.push('/word-list/intermediate')}
        style={styles.card}
      />
      <LevelCard
        title="Advanced Vocabulary"
        subtitle={`${counts.advanced} advanced words`}
        color={COLORS.advanced}
        onPress={() => router.push('/word-list/advanced')}
        style={styles.card}
      />
      <LevelCard
        title="Daily Words"
        subtitle="5 random words every day"
        color={COLORS.daily}
        onPress={() => router.push('/daily-words')}
        style={styles.card}
      />
      <LevelCard
        title="Search Words"
        subtitle="Find any word"
        color={COLORS.search}
        onPress={() => router.push('/(tabs)/search')}
        style={styles.card}
      />
      <LevelCard
        title="Favorite Words"
        subtitle="Your saved words"
        color={COLORS.favorites}
        onPress={() => router.push('/(tabs)/favorites')}
        style={styles.card}
      />
      <LevelCard
        title="Read Words"
        subtitle="Words you've marked as read"
        color={COLORS.success}
        onPress={() => router.push('/read-words')}
        style={styles.card}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.surface,
  },
  content: {
    padding: SPACING.lg,
    paddingBottom: SPACING.xxl,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  card: {
    marginBottom: SPACING.md,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
});
