import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';
import { formatReadableDateTime } from '../utils/date';
import { TagChip } from './TagChip';

interface ParticipantCardProps {
  name: string;
  avatarUri?: string;
  date: string;
  time: string;
  intentTags: string[];
  skills: string[];
  groupPreference: string;
  isCurrentUser?: boolean;
  onConnect?: () => void;
}

export const ParticipantCard = ({
  name,
  avatarUri,
  date,
  time,
  intentTags,
  skills,
  groupPreference,
  isCurrentUser = false,
  onConnect,
}: ParticipantCardProps) => (
  <View style={styles.card}>
    <View style={styles.header}>
      <View style={styles.userRow}>
        <Image
          source={{
            uri:
              avatarUri ??
              'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
          }}
          style={styles.avatar}
        />
        <View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.subtext}>{formatReadableDateTime(date, time)}</Text>
        </View>
      </View>

      {isCurrentUser ? (
        <View style={styles.selfBadge}>
          <Text style={styles.selfLabel}>You</Text>
        </View>
      ) : (
        <Pressable onPress={onConnect} style={({ pressed }) => [styles.connectButton, pressed ? styles.pressed : undefined]}>
          <Text style={styles.connectLabel}>Connect</Text>
        </Pressable>
      )}
    </View>

    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Intent</Text>
      <View style={styles.wrap}>
        {intentTags.map((tag) => (
          <TagChip key={tag} label={tag} compact />
        ))}
      </View>
    </View>

    <View style={styles.section}>
      <Text style={styles.sectionLabel}>Skills</Text>
      <View style={styles.wrap}>
        {skills.map((skill) => (
          <TagChip key={skill} label={skill} compact />
        ))}
      </View>
    </View>

    <Text style={styles.preference}>Preference: {groupPreference}</Text>
  </View>
);

const styles = StyleSheet.create({
  card: {
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E5E7EB',
  },
  name: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  subtext: {
    color: colors.mutedText,
    fontSize: 12,
    marginTop: 2,
  },
  connectButton: {
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
  },
  connectLabel: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
  },
  section: {
    gap: spacing.xs,
  },
  sectionLabel: {
    color: colors.mutedText,
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  preference: {
    fontSize: 13,
    color: colors.text,
    fontWeight: '500',
  },
  selfBadge: {
    borderRadius: radius.md,
    backgroundColor: '#DCFCE7',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  selfLabel: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
