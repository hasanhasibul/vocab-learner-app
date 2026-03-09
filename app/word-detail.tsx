import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as Speech from 'expo-speech';
import * as Haptics from 'expo-haptics';
import { Ionicons } from '@expo/vector-icons';
import { findWord } from '@/utils/loadWords';
import { isFavorite, toggleFavorite } from '@/utils/favorites';
import type { Level } from '@/types/vocabulary';
import { COLORS, SPACING, RADIUS, SHADOWS } from '@/constants/theme';

export default function WordDetailScreen() {
  const params = useLocalSearchParams<{ level: string; word: string }>();
  const level = (params.level ?? 'basic') as Level;
  const wordParam = params.word ?? '';

  const [word, setWord] = useState<ReturnType<typeof findWord>>(undefined);
  const [favorite, setFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setWord(findWord(level, wordParam));
    setLoading(false);
  }, [level, wordParam]);

  useEffect(() => {
    if (word) {
      isFavorite(level, word.word).then(setFavorite);
    }
  }, [level, word]);

  const handlePronounce = () => {
    if (!word) return;
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    Speech.speak(word.word, {
      language: 'en-US',
      rate: 0.9,
    });
  };

  const handleToggleFavorite = async () => {
    if (!word) return;
    const next = await toggleFavorite(level, word.word);
    setFavorite(next);
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
  };

  const handleSpeakExample = (text: string) => {
    try {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } catch {}
    Speech.speak(text, {
      language: 'en-US',
      rate: 0.9,
    });
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (!word) {
    return (
      <View style={styles.centered}>
        <Text style={styles.emptyText}>Word not found.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.card}>
        <Text style={styles.wordTitle}>{word.word}</Text>
        <Text style={styles.bangla}>
          {Array.isArray(word.bangla) ? word.bangla.join(', ') : word.bangla}
        </Text>

        {word.synonyms && word.synonyms.length > 0 ? (
          <View style={styles.synonymsWrap}>
            <Text style={styles.synonymsLabel}>Synonyms</Text>
            <Text style={styles.synonyms}>
              {word.synonyms.join(', ')}
            </Text>
          </View>
        ) : null}

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={handlePronounce}
            activeOpacity={0.8}
          >
            <Ionicons name="volume-high" size={22} color="#FFFFFF" />
            <Text style={styles.primaryButtonText}>Pronounce</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.button, styles.favButton]}
            onPress={handleToggleFavorite}
            activeOpacity={0.8}
          >
            <Ionicons
              name={favorite ? 'heart' : 'heart-outline'}
              size={22}
              color={favorite ? COLORS.favorites : COLORS.text}
            />
            <Text style={styles.favButtonText}>
              {favorite ? 'Saved' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Basic</Text>
          <TouchableOpacity
            onPress={() => handleSpeakExample(word.example_basic)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.playIconWrap}
          >
            <Ionicons name="play-circle" size={28} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.example}>{word.example_basic}</Text>
        {word.example_basic_bn ? (
          <Text style={styles.exampleBn}>{word.example_basic_bn}</Text>
        ) : null}
      </View>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Intermediate</Text>
          <TouchableOpacity
            onPress={() => handleSpeakExample(word.example_intermediate)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.playIconWrap}
          >
            <Ionicons name="play-circle" size={28} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.example}>{word.example_intermediate}</Text>
        {word.example_intermediate_bn ? (
          <Text style={styles.exampleBn}>{word.example_intermediate_bn}</Text>
        ) : null}
      </View>
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Advanced</Text>
          <TouchableOpacity
            onPress={() => handleSpeakExample(word.example_advanced)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.playIconWrap}
          >
            <Ionicons name="play-circle" size={28} color={COLORS.primary} />
          </TouchableOpacity>
        </View>
        <Text style={styles.example}>{word.example_advanced}</Text>
        {word.example_advanced_bn ? (
          <Text style={styles.exampleBn}>{word.example_advanced_bn}</Text>
        ) : null}
      </View>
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: COLORS.textSecondary,
  },
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.lg,
    padding: SPACING.lg,
    marginBottom: SPACING.lg,
    ...SHADOWS.md,
  },
  wordTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: SPACING.xs,
  },
  bangla: {
    fontSize: 20,
    color: COLORS.textSecondary,
    marginBottom: SPACING.sm,
  },
  synonymsWrap: {
    marginBottom: SPACING.lg,
  },
  synonymsLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
    marginBottom: SPACING.xs,
  },
  synonyms: {
    fontSize: 16,
    color: COLORS.text,
    fontStyle: 'italic',
  },
  actions: {
    flexDirection: 'row',
    gap: SPACING.sm,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACING.sm,
    paddingVertical: SPACING.md,
    borderRadius: RADIUS.md,
  },
  primaryButton: {
    backgroundColor: COLORS.primary,
  },
  primaryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  favButton: {
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  favButtonText: {
    color: COLORS.text,
    fontWeight: '600',
    fontSize: 16,
  },
  section: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.lg,
    marginBottom: SPACING.md,
    ...SHADOWS.sm,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: SPACING.sm,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.textSecondary,
    textTransform: 'uppercase',
  },
  playIconWrap: {
    padding: SPACING.xs,
  },
  example: {
    fontSize: 16,
    color: COLORS.text,
    lineHeight: 24,
  },
  exampleBn: {
    fontSize: 15,
    color: COLORS.textSecondary,
    lineHeight: 22,
    marginTop: SPACING.xs,
  },
});
