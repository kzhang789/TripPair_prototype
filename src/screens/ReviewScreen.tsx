import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../components/PrimaryButton';
import { StarRating } from '../components/StarRating';
import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';
import { formatReadableDateTime } from '../utils/date';

type Props = NativeStackScreenProps<AppStackParamList, 'ReviewVisit'>;

export const ReviewScreen = ({ route, navigation }: Props) => {
  const { registrationId } = route.params;
  const {
    currentUser,
    visitRegistrations,
    getPoiById,
    getUserById,
    addDestinationReview,
    addCompanionReview,
    markVisitReviewed,
  } = useAppContext();

  const registration = visitRegistrations.find((item) => item.id === registrationId);
  const poi = registration ? getPoiById(registration.poiId) : undefined;

  const companionCandidate = useMemo(() => {
    if (!registration || !currentUser) {
      return undefined;
    }

    const sameSlot = visitRegistrations.filter(
      (item) =>
        item.poiId === registration.poiId &&
        item.date === registration.date &&
        item.time === registration.time &&
        item.userId !== currentUser.id
    );

    return sameSlot.length > 0 ? getUserById(sameSlot[0].userId) : undefined;
  }, [currentUser, getUserById, registration, visitRegistrations]);

  const [destinationRating, setDestinationRating] = useState(5);
  const [destinationComment, setDestinationComment] = useState('');
  const [companionRating, setCompanionRating] = useState(5);
  const [companionComment, setCompanionComment] = useState('');

  const handleSubmit = () => {
    if (!registration || !poi) {
      return;
    }

    addDestinationReview(registration.poiId, destinationRating, destinationComment);

    if (companionCandidate) {
      addCompanionReview(companionCandidate.id, companionRating, companionComment);
    }

    markVisitReviewed(registration.id);
    Alert.alert('Thanks for your feedback', 'Your destination and companion reviews were saved locally.');
    navigation.goBack();
  };

  if (!registration || !poi) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={styles.muted}>Visit not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.select({ ios: 'padding', android: undefined })}
      >
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.headerCard}>
            <Text style={styles.title}>Post-visit feedback</Text>
            <Text style={styles.meta}>{poi.name}</Text>
            <Text style={styles.meta}>{formatReadableDateTime(registration.date, registration.time)}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Review destination</Text>
            <StarRating value={destinationRating} onChange={setDestinationRating} size={26} />
            <TextInput
              value={destinationComment}
              onChangeText={setDestinationComment}
              placeholder="How was this destination experience?"
              placeholderTextColor="#9CA3AF"
              style={[styles.input, styles.textArea]}
              multiline
            />
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Review companion</Text>
            <Text style={styles.meta}>
              {companionCandidate
                ? `Companion: ${companionCandidate.name}`
                : 'No companion in the exact slot, this section is optional.'}
            </Text>
            <StarRating value={companionRating} onChange={setCompanionRating} size={26} />
            <TextInput
              value={companionComment}
              onChangeText={setCompanionComment}
              placeholder="How was your pairing experience?"
              placeholderTextColor="#9CA3AF"
              style={[styles.input, styles.textArea]}
              multiline
            />
          </View>

          <PrimaryButton title="Submit Reviews" onPress={handleSubmit} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: 80,
  },
  headerCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '800',
  },
  meta: {
    color: colors.mutedText,
    fontSize: 13,
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: '#FCFCFD',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    color: colors.text,
    fontSize: 14,
  },
  textArea: {
    minHeight: 90,
    textAlignVertical: 'top',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  muted: {
    color: colors.mutedText,
  },
});
