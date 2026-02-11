import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colors, radius, spacing } from '../theme';

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
}

export const PrimaryButton = ({
  title,
  onPress,
  variant = 'primary',
  disabled = false,
}: PrimaryButtonProps) => {
  const variantStyles = variantStyleMap[variant];

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.button,
        variantStyles.container,
        disabled && styles.disabled,
        pressed && !disabled ? styles.pressed : undefined,
      ]}
    >
      <Text style={[styles.label, variantStyles.label]}>{title}</Text>
    </Pressable>
  );
};

const variantStyleMap: Record<ButtonVariant, { container: object; label: object }> = {
  primary: {
    container: {
      backgroundColor: colors.primary,
    },
    label: {
      color: '#FFFFFF',
    },
  },
  secondary: {
    container: {
      backgroundColor: colors.primarySoft,
      borderWidth: 1,
      borderColor: colors.primary,
    },
    label: {
      color: colors.primary,
    },
  },
  danger: {
    container: {
      backgroundColor: '#FEE2E2',
      borderColor: colors.danger,
      borderWidth: 1,
    },
    label: {
      color: colors.danger,
    },
  },
};

const styles = StyleSheet.create({
  button: {
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
  },
  disabled: {
    opacity: 0.45,
  },
  pressed: {
    transform: [{ scale: 0.99 }],
  },
});
