import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';

interface ChatFloatingButtonProps {
  onPress: () => void;
}

export const ChatFloatingButton = ({ onPress }: ChatFloatingButtonProps) => (
  <View pointerEvents="box-none" style={styles.container}>
    <Pressable onPress={onPress} style={({ pressed }) => [styles.button, pressed ? styles.pressed : undefined]}>
      <Ionicons name="chatbubble-ellipses" size={18} color="#FFFFFF" />
      <Text style={styles.label}>Chat</Text>
    </Pressable>
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: spacing.lg,
    bottom: 88,
  },
  button: {
    backgroundColor: colors.primary,
    borderRadius: radius.xl,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  label: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 14,
  },
  pressed: {
    transform: [{ scale: 0.98 }],
  },
});
