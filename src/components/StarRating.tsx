import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { colors, spacing } from '../theme';

interface StarRatingProps {
  value: number;
  max?: number;
  size?: number;
  onChange?: (value: number) => void;
}

export const StarRating = ({ value, max = 5, size = 16, onChange }: StarRatingProps) => (
  <View style={styles.row}>
    {Array.from({ length: max }, (_, index) => {
      const starValue = index + 1;
      const filled = starValue <= value;

      return (
        <Pressable
          key={starValue}
          disabled={!onChange}
          onPress={() => onChange?.(starValue)}
          hitSlop={6}
        >
          <FontAwesome
            name={filled ? 'star' : 'star-o'}
            size={size}
            color={filled ? colors.warning : '#CBD5E1'}
          />
        </Pressable>
      );
    })}
  </View>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.xs,
    alignItems: 'center',
  },
});
