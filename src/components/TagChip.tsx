import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '../theme';

interface TagChipProps {
  label: string;
  selected?: boolean;
  onPress?: () => void;
  compact?: boolean;
}

export const TagChip = ({ label, selected = false, onPress, compact = false }: TagChipProps) => (
  <Pressable
    disabled={!onPress}
    onPress={onPress}
    style={({ pressed }) => [
      styles.base,
      compact ? styles.compact : undefined,
      selected ? styles.selected : undefined,
      pressed && onPress ? styles.pressed : undefined,
    ]}
  >
    <Text style={[styles.label, selected ? styles.selectedLabel : undefined]}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm - 2,
  },
  compact: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  selected: {
    borderColor: colors.primary,
    backgroundColor: colors.primarySoft,
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '500',
  },
  selectedLabel: {
    color: colors.primary,
  },
  pressed: {
    opacity: 0.85,
  },
});
