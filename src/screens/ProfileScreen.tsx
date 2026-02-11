import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import React, { useMemo } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../components/PrimaryButton';
import { TagChip } from '../components/TagChip';
import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';
import { compareDateTimesAsc, formatReadableDateTime, isVisitPast } from '../utils/date';
import { average, getCompanionReviews } from '../utils/ratings';

export const ProfileScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const {
    currentUser,
    visitRegistrations,
    reviews,
    getPoiById,
    signOut,
    deleteAccount,
  } = useAppContext();

  const myVisits = useMemo(
    () =>
      visitRegistrations
        .filter((registration) => registration.userId === currentUser?.id)
        .sort(compareDateTimesAsc),
    [currentUser?.id, visitRegistrations]
  );

  const upcomingVisits = myVisits.filter((visit) => !isVisitPast(visit.date, visit.time));
  const pastVisits = [...myVisits.filter((visit) => isVisitPast(visit.date, visit.time))].reverse();

  const receivedReviews = useMemo(
    () => getCompanionReviews(reviews, currentUser?.id ?? ''),
    [currentUser?.id, reviews]
  );
  const reviewRating = average(receivedReviews.map((review) => review.rating));

  const handleDeleteAccount = () => {
    Alert.alert('Delete account', 'This removes your mock profile and local data.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: deleteAccount,
      },
    ]);
  };

  if (!currentUser) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={styles.muted}>Sign in to view your profile.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <Image
            source={{
              uri:
                currentUser.photoUri ??
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
            }}
            style={styles.avatar}
          />
          <Text style={styles.name}>{currentUser.name}</Text>
          <Text style={styles.detail}>
            {currentUser.nationality} · {currentUser.gender}
          </Text>
          <Text style={styles.detail}>
            Rating {reviewRating ? reviewRating.toFixed(1) : 'N/A'} ({receivedReviews.length} review
            {receivedReviews.length === 1 ? '' : 's'})
          </Text>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Interests</Text>
            <View style={styles.wrap}>
              {currentUser.interests.map((interest) => (
                <TagChip key={interest} label={interest} compact />
              ))}
            </View>
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Languages</Text>
            <View style={styles.wrap}>
              {currentUser.languages.map((language) => (
                <TagChip key={language} label={language} compact />
              ))}
            </View>
          </View>

          <Text style={styles.personality}>Personality: {currentUser.personalityTag}</Text>
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Upcoming visits</Text>
          {upcomingVisits.length === 0 ? (
            <Text style={styles.muted}>No upcoming visits yet.</Text>
          ) : (
            upcomingVisits.map((visit) => (
              <View key={visit.id} style={styles.visitCard}>
                <Text style={styles.visitTitle}>{getPoiById(visit.poiId)?.name ?? 'Unknown destination'}</Text>
                <Text style={styles.visitMeta}>{formatReadableDateTime(visit.date, visit.time)}</Text>
              </View>
            ))
          )}
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>Past visits</Text>
          {pastVisits.length === 0 ? (
            <Text style={styles.muted}>No past visits yet.</Text>
          ) : (
            pastVisits.map((visit) => (
              <View key={visit.id} style={styles.visitCard}>
                <Text style={styles.visitTitle}>{getPoiById(visit.poiId)?.name ?? 'Unknown destination'}</Text>
                <Text style={styles.visitMeta}>{formatReadableDateTime(visit.date, visit.time)}</Text>
                <PrimaryButton
                  title={visit.isReviewed ? 'Review submitted' : 'Leave review'}
                  variant="secondary"
                  disabled={visit.isReviewed}
                  onPress={() => navigation.navigate('ReviewVisit', { registrationId: visit.id })}
                />
              </View>
            ))
          )}
        </View>

        <View style={styles.block}>
          <Text style={styles.blockTitle}>What companions said</Text>
          {receivedReviews.length === 0 ? (
            <Text style={styles.muted}>No companion reviews yet.</Text>
          ) : (
            receivedReviews.slice(0, 4).map((review) => (
              <View key={review.id} style={styles.reviewCard}>
                <Text style={styles.reviewRating}>{'★'.repeat(review.rating)}</Text>
                <Text style={styles.reviewComment}>{review.comment}</Text>
              </View>
            ))
          )}
        </View>

        <View style={styles.authActions}>
          <PrimaryButton title="Sign Out" onPress={signOut} variant="secondary" />
          <PrimaryButton title="Delete Account" onPress={handleDeleteAccount} variant="danger" />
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
    gap: spacing.md,
    paddingBottom: 120,
  },
  profileCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    alignItems: 'center',
    gap: spacing.xs,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    marginBottom: spacing.xs,
  },
  name: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '800',
  },
  detail: {
    color: colors.mutedText,
    fontSize: 13,
  },
  section: {
    marginTop: spacing.sm,
    width: '100%',
    gap: spacing.xs,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  personality: {
    marginTop: spacing.sm,
    color: colors.text,
    fontWeight: '600',
    fontSize: 13,
  },
  block: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: spacing.sm,
  },
  blockTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  visitCard: {
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.sm,
    gap: spacing.xs,
  },
  visitTitle: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
  },
  visitMeta: {
    color: colors.mutedText,
    fontSize: 12,
  },
  reviewCard: {
    borderTopColor: colors.border,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingTop: spacing.sm,
    gap: spacing.xs,
  },
  reviewRating: {
    color: '#F59E0B',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  reviewComment: {
    color: colors.text,
    fontSize: 13,
    lineHeight: 19,
  },
  authActions: {
    gap: spacing.sm,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  muted: {
    color: colors.mutedText,
    fontSize: 13,
  },
});
