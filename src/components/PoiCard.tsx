import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, radius, spacing } from '../theme';
import { Poi } from '../types/models';
import { StarRating } from './StarRating';

interface PoiCardProps {
  poi: Poi;
  totalSignedUp: number;
  rating: number;
  destinationReviewCount: number;
  onPress: () => void;
}

export const PoiCard = ({
  poi,
  totalSignedUp,
  rating,
  destinationReviewCount,
  onPress,
}: PoiCardProps) => (
  <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed ? styles.pressed : undefined]}>
    <Image source={{ uri: poi.imageUri }} style={styles.image} />

    <View style={styles.content}>
      <Text style={styles.name}>{poi.name}</Text>
      <Text style={styles.description} numberOfLines={2}>
        {poi.shortDescription}
      </Text>

      <View style={styles.metaRow}>
        <Text style={styles.metaLabel}>Best season: {poi.bestSeason}</Text>
        <Text style={styles.metaLabel}>{totalSignedUp} joined</Text>
      </View>

      <View style={styles.ratingRow}>
        <StarRating value={Math.round(rating)} size={13} />
        <Text style={styles.ratingText}>
          {rating.toFixed(1)} ({destinationReviewCount} reviews)
        </Text>
      </View>
    </View>
  </Pressable>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
    marginBottom: spacing.md,
  },
  image: {
    width: '100%',
    height: 170,
  },
  content: {
    padding: spacing.md,
    gap: spacing.sm,
  },
  name: {
    fontSize: 17,
    color: colors.text,
    fontWeight: '700',
  },
  description: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  metaLabel: {
    color: colors.mutedText,
    fontSize: 12,
    fontWeight: '500',
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  ratingText: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.88,
  },
});
