import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  type ViewStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, RADIUS, SHADOWS } from '@/constants/theme';
import type { WordItem } from '@/types/vocabulary';

export interface WordCardProps {
  word: WordItem;
  onPress: () => void;
  /** 1-based serial number shown in the list (e.g. 1, 2, 3) */
  index?: number;
  showBangla?: boolean;
  /** When true, Bangla is hidden until user taps the eye button */
  banglaInitiallyHidden?: boolean;
  /** When set, shows read/unread icon and allows toggling */
  isRead?: boolean;
  onToggleRead?: () => void;
  style?: ViewStyle;
}

export function WordCard({
  word,
  onPress,
  index,
  showBangla = true,
  banglaInitiallyHidden = false,
  isRead = false,
  onToggleRead,
  style,
}: WordCardProps) {
  const [banglaVisible, setBanglaVisible] = useState(!banglaInitiallyHidden);
  const showBanglaText = banglaInitiallyHidden ? banglaVisible : showBangla;

  return (
    <View style={[styles.card, style]}>
      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPress}
        style={styles.content}
      >
        <View style={styles.textWrap}>
          <View style={styles.line1}>
            {index != null ? (
              <Text style={styles.serial} numberOfLines={1}>
                {index}.
              </Text>
            ) : null}
            <Text style={styles.word} numberOfLines={1}>
              {word.word}
            </Text>
          </View>
          {showBanglaText ? (
            <Text style={styles.bangla} numberOfLines={2}>
              {Array.isArray(word.bangla) ? word.bangla.join(', ') : word.bangla}
            </Text>
          ) : null}
        </View>
        {banglaInitiallyHidden ? (
          <TouchableOpacity
            onPress={() => setBanglaVisible((v) => !v)}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.iconWrap}
          >
            <Ionicons
              name={banglaVisible ? 'eye-off-outline' : 'eye-outline'}
              size={24}
              color={COLORS.textSecondary}
            />
          </TouchableOpacity>
        ) : null}
        {onToggleRead != null ? (
          <TouchableOpacity
            onPress={onToggleRead}
            hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
            style={styles.iconWrap}
          >
            <Ionicons
              name={isRead ? 'checkmark-circle' : 'checkmark-circle-outline'}
              size={28}
              color={isRead ? COLORS.success : COLORS.textSecondary}
            />
          </TouchableOpacity>
        ) : null}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    paddingVertical: SPACING.md,
    paddingHorizontal: SPACING.lg,
    borderRadius: RADIUS.sm,
    marginHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    ...SHADOWS.sm,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  textWrap: {
    flex: 1,
  },
  line1: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  serial: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.textSecondary,
    marginRight: SPACING.xs,
    lineHeight: 22,
  },
  word: {
    fontSize: 17,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 22,
  },
  bangla: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: SPACING.xs,
    lineHeight: 20,
  },
  iconWrap: {
    padding: SPACING.xs,
  },
});
