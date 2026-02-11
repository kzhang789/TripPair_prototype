import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useEffect, useMemo, useState } from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../components/PrimaryButton';
import { StarRating } from '../components/StarRating';
import { TagChip } from '../components/TagChip';
import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';
import { compareDateTimesAsc, formatReadableDate } from '../utils/date';
import { getDestinationReviews, getPoiRating } from '../utils/ratings';

type Props = NativeStackScreenProps<AppStackParamList, 'PoiDetail'>;

export const PoiDetailScreen = ({ route, navigation }: Props) => {
  const { poiId } = route.params;
  const { getPoiById, visitRegistrations, reviews } = useAppContext();

  const poi = getPoiById(poiId);

  const slots = useMemo(() => {
    const grouped: Record<string, { date: string; time: string; count: number }> = {};
    visitRegistrations
      .filter((registration) => registration.poiId === poiId)
      .forEach((registration) => {
        const key = `${registration.date}_${registration.time}`;
        const current = grouped[key];
        grouped[key] = {
          date: registration.date,
          time: registration.time,
          count: current ? current.count + 1 : 1,
        };
      });

    return Object.values(grouped).sort(compareDateTimesAsc);
  }, [poiId, visitRegistrations]);

  const destinationReviews = useMemo(
    () => getDestinationReviews(reviews, poiId),
    [poiId, reviews]
  );

  const [selectedSlotKey, setSelectedSlotKey] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (slots.length === 0) {
      setSelectedSlotKey(undefined);
      return;
    }

    setSelectedSlotKey((previous) => previous ?? `${slots[0].date}_${slots[0].time}`);
  }, [slots]);

  if (!poi) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={styles.notFound}>Destination not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const activeSlot = slots.find((slot) => `${slot.date}_${slot.time}` === selectedSlotKey);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Image source={{ uri: poi.imageUri }} style={styles.image} />

        <View style={styles.card}>
          <Text style={styles.name}>{poi.name}</Text>
          <Text style={styles.location}>{poi.location}</Text>
          <Text style={styles.description}>{poi.longDescription}</Text>

          <View style={styles.ratingRow}>
            <StarRating value={Math.round(getPoiRating(poi, reviews))} />
            <Text style={styles.ratingText}>
              {getPoiRating(poi, reviews).toFixed(1)} · {destinationReviews.length} destination reviews
            </Text>
          </View>

          <Text style={styles.meta}>Best season: {poi.bestSeason}</Text>
          <Text style={styles.meta}>Typical time of day: {poi.timeOfDay}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Available date/time slots</Text>
          <View style={styles.wrap}>
            {slots.length === 0 ? (
              <Text style={styles.empty}>No participants yet. Be the first to join this destination.</Text>
            ) : (
              slots.map((slot) => {
                const key = `${slot.date}_${slot.time}`;
                return (
                  <TagChip
                    key={key}
                    label={`${formatReadableDate(slot.date)} ${slot.time} (${slot.count})`}
                    selected={selectedSlotKey === key}
                    onPress={() => setSelectedSlotKey(key)}
                  />
                );
              })
            )}
          </View>

          <View style={styles.buttonGroup}>
            <PrimaryButton
              title="Join This Visit"
              onPress={() => navigation.navigate('JoinVisit', { poiId })}
            />
            <PrimaryButton
              title="View Participants"
              variant="secondary"
              disabled={!activeSlot}
              onPress={() => {
                if (!activeSlot) {
                  return;
                }
                navigation.navigate('Participants', {
                  poiId,
                  date: activeSlot.date,
                  time: activeSlot.time,
                });
              }}
            />
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Recent destination feedback</Text>
          {destinationReviews.slice(0, 3).map((review) => (
            <View key={review.id} style={styles.reviewItem}>
              <StarRating value={review.rating} size={14} />
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
          {destinationReviews.length === 0 ? (
            <Text style={styles.empty}>No reviews yet for this destination.</Text>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    paddingBottom: 120,
    gap: spacing.md,
  },
  image: {
    width: '100%',
    height: 230,
    borderRadius: radius.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    padding: spacing.md,
    gap: spacing.sm,
  },
  name: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  location: {
    color: colors.mutedText,
    fontSize: 13,
  },
  description: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 21,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  ratingText: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
  meta: {
    color: colors.mutedText,
    fontSize: 13,
  },
  sectionTitle: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 15,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  buttonGroup: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  reviewItem: {
    gap: spacing.xs,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  reviewComment: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 19,
  },
  empty: {
    color: colors.mutedText,
    fontSize: 13,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFound: {
    color: colors.mutedText,
    fontSize: 15,
  },
});
