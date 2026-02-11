import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import React, { useMemo, useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PoiCard } from '../components/PoiCard';
import { TagChip } from '../components/TagChip';
import { categoryOptions } from '../data/mockData';
import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, spacing } from '../theme';
import { AppCategory, TimeOfDay } from '../types/models';
import { compareDateTimesAsc, getTimeOfDayFromTime } from '../utils/date';
import { getDestinationReviews, getPoiRating } from '../utils/ratings';

type ExploreSort = 'Popularity' | 'Rating' | 'Date';

const sortOptions: ExploreSort[] = ['Popularity', 'Rating', 'Date'];
const timeOptions: Array<TimeOfDay | 'Any'> = ['Any', 'Morning', 'Afternoon', 'Evening', 'Night'];

export const ExploreScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { pois, visitRegistrations, reviews } = useAppContext();

  const [selectedCategory, setSelectedCategory] = useState<AppCategory>('Travel / Places of Interest');
  const [sortBy, setSortBy] = useState<ExploreSort>('Popularity');
  const [selectedDate, setSelectedDate] = useState<string>('Any');
  const [selectedTimeOfDay, setSelectedTimeOfDay] = useState<TimeOfDay | 'Any'>('Any');

  const dateOptions = useMemo(() => {
    const values = new Set<string>();
    visitRegistrations.forEach((registration) => values.add(registration.date));
    return ['Any', ...Array.from(values).sort()];
  }, [visitRegistrations]);

  const signedUpByPoi = useMemo(() => {
    const counts: Record<string, number> = {};
    visitRegistrations.forEach((registration) => {
      counts[registration.poiId] = (counts[registration.poiId] ?? 0) + 1;
    });
    return counts;
  }, [visitRegistrations]);

  const earliestSlotByPoi = useMemo(() => {
    const slots: Record<string, { date: string; time: string } | undefined> = {};

    visitRegistrations.forEach((registration) => {
      const current = slots[registration.poiId];
      if (!current || compareDateTimesAsc(registration, current) < 0) {
        slots[registration.poiId] = {
          date: registration.date,
          time: registration.time,
        };
      }
    });

    return slots;
  }, [visitRegistrations]);

  const filteredPois = useMemo(() => {
    const byCategory = pois.filter((poi) => poi.category === selectedCategory);

    const byDate = byCategory.filter((poi) => {
      if (selectedDate === 'Any') {
        return true;
      }
      return visitRegistrations.some(
        (registration) => registration.poiId === poi.id && registration.date === selectedDate
      );
    });

    const byTime = byDate.filter((poi) => {
      if (selectedTimeOfDay === 'Any') {
        return true;
      }

      const hasMatchingSlot = visitRegistrations.some(
        (registration) =>
          registration.poiId === poi.id &&
          getTimeOfDayFromTime(registration.time) === selectedTimeOfDay
      );

      return hasMatchingSlot || poi.timeOfDay === selectedTimeOfDay;
    });

    return [...byTime].sort((first, second) => {
      if (sortBy === 'Popularity') {
        return (signedUpByPoi[second.id] ?? 0) - (signedUpByPoi[first.id] ?? 0);
      }

      if (sortBy === 'Rating') {
        return getPoiRating(second, reviews) - getPoiRating(first, reviews);
      }

      const firstSlot = earliestSlotByPoi[first.id];
      const secondSlot = earliestSlotByPoi[second.id];

      if (!firstSlot && !secondSlot) {
        return 0;
      }
      if (!firstSlot) {
        return 1;
      }
      if (!secondSlot) {
        return -1;
      }
      return compareDateTimesAsc(firstSlot, secondSlot);
    });
  }, [
    earliestSlotByPoi,
    pois,
    reviews,
    selectedCategory,
    selectedDate,
    selectedTimeOfDay,
    signedUpByPoi,
    sortBy,
    visitRegistrations,
  ]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Explore Los Angeles</Text>
          <Text style={styles.subtitle}>
            Pair by exact place + date + time for one-stop experiences.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Categories</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalWrap}>
              {categoryOptions.map((category) => (
                <TagChip
                  key={category}
                  label={category}
                  selected={selectedCategory === category}
                  onPress={() => setSelectedCategory(category)}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Sort by</Text>
          <View style={styles.wrap}>
            {sortOptions.map((option) => (
              <TagChip
                key={option}
                label={option}
                selected={sortBy === option}
                onPress={() => setSortBy(option)}
              />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Date filter</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalWrap}>
              {dateOptions.map((dateOption) => (
                <TagChip
                  key={dateOption}
                  label={dateOption}
                  selected={selectedDate === dateOption}
                  onPress={() => setSelectedDate(dateOption)}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Time of day</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalWrap}>
              {timeOptions.map((option) => (
                <TagChip
                  key={option}
                  label={option}
                  selected={selectedTimeOfDay === option}
                  onPress={() => setSelectedTimeOfDay(option)}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        {filteredPois.length === 0 ? (
          <Text style={styles.emptyState}>No destinations found for the selected filters.</Text>
        ) : (
          filteredPois.map((poi) => (
            <PoiCard
              key={poi.id}
              poi={poi}
              totalSignedUp={signedUpByPoi[poi.id] ?? 0}
              rating={getPoiRating(poi, reviews)}
              destinationReviewCount={getDestinationReviews(reviews, poi.id).length}
              onPress={() => navigation.navigate('PoiDetail', { poiId: poi.id })}
            />
          ))
        )}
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
  header: {
    gap: spacing.xs,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 14,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 13,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  horizontalWrap: {
    flexDirection: 'row',
    gap: spacing.xs,
    paddingRight: spacing.lg,
  },
  emptyState: {
    color: colors.mutedText,
    fontSize: 14,
    marginTop: spacing.md,
  },
});
