import { FontAwesome } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';

type SocialProvider = 'Google' | 'Apple' | 'Facebook';

interface SocialButtonProps {
  provider: SocialProvider;
  onPress: () => void;
}

const providerConfig: Record<SocialProvider, { icon: keyof typeof FontAwesome.glyphMap; color: string }> = {
  Google: { icon: 'google', color: '#DB4437' },
  Apple: { icon: 'apple', color: '#111111' },
  Facebook: { icon: 'facebook', color: '#1877F2' },
};

export const SocialButton = ({ provider, onPress }: SocialButtonProps) => {
  const config = providerConfig[provider];

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed ? styles.pressed : undefined]}
    >
      <View style={styles.row}>
        <FontAwesome name={config.icon} size={16} color={config.color} />
        <Text style={styles.label}>Continue with {provider}</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingVertical: spacing.md - 2,
    paddingHorizontal: spacing.md,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    justifyContent: 'center',
  },
  label: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '500',
  },
  pressed: {
    opacity: 0.75,
  },
});
