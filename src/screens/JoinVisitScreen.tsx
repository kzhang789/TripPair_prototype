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
import { TagChip } from '../components/TagChip';
import {
  intentTagOptions,
  lookingForOptions,
  skillOptions,
} from '../data/mockData';
import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';
import { GroupPreference, LookingFor } from '../types/models';
import { compareDateTimesAsc } from '../utils/date';

type Props = NativeStackScreenProps<AppStackParamList, 'JoinVisit'>;

export const JoinVisitScreen = ({ route, navigation }: Props) => {
  const { poiId } = route.params;
  const { getPoiById, joinVisit, visitRegistrations } = useAppContext();

  const poi = getPoiById(poiId);

  const slotOptions = useMemo(() => {
    const map = new Map<string, { date: string; time: string }>();
    visitRegistrations
      .filter((registration) => registration.poiId === poiId)
      .forEach((registration) => {
        map.set(`${registration.date}_${registration.time}`, {
          date: registration.date,
          time: registration.time,
        });
      });
    return Array.from(map.values()).sort(compareDateTimesAsc);
  }, [poiId, visitRegistrations]);

  const [date, setDate] = useState(slotOptions[0]?.date ?? '');
  const [time, setTime] = useState(slotOptions[0]?.time ?? '14:00');
  const [lookingFor, setLookingFor] = useState<LookingFor>('Everyone');
  const [intentTags, setIntentTags] = useState<string[]>(['Explore together']);
  const [skills, setSkills] = useState<string[]>(['Photographer']);
  const [groupPreference, setGroupPreference] = useState<GroupPreference>('Pair');
  const [ticketVerificationUri, setTicketVerificationUri] = useState<string | undefined>(undefined);
  const [idVerificationUri, setIdVerificationUri] = useState<string | undefined>(undefined);

  const toggleListItem = (value: string, list: string[], update: (items: string[]) => void) => {
    update(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const handleConfirm = () => {
    if (!date.trim() || !time.trim()) {
      Alert.alert('Missing info', 'Please select a date and time for your visit.');
      return;
    }

    const registration = joinVisit({
      poiId,
      date: date.trim(),
      time: time.trim(),
      lookingFor,
      intentTags,
      skills,
      groupPreference,
      ticketVerificationUri,
      idVerificationUri,
    });

    if (!registration) {
      Alert.alert('Not signed in', 'Please sign in again to continue.');
      return;
    }

    Alert.alert('Visit joined', 'You are now registered for this date and time slot.');
    navigation.replace('Participants', {
      poiId,
      date: registration.date,
      time: registration.time,
    });
  };

  if (!poi) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={styles.muted}>Destination not found.</Text>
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
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.headerCard}>
            <Text style={styles.poiTitle}>{poi.name}</Text>
            <Text style={styles.poiSubtitle}>
              Pick exact date/time and matching intent for this single-stop visit.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Date and time</Text>
            {slotOptions.length > 0 ? (
              <>
                <Text style={styles.label}>Use existing slot</Text>
                <View style={styles.wrap}>
                  {slotOptions.map((slot) => {
                    const key = `${slot.date}_${slot.time}`;
                    const selected = slot.date === date && slot.time === time;
                    return (
                      <TagChip
                        key={key}
                        label={`${slot.date} ${slot.time}`}
                        selected={selected}
                        onPress={() => {
                          setDate(slot.date);
                          setTime(slot.time);
                        }}
                      />
                    );
                  })}
                </View>
              </>
            ) : null}

            <Text style={styles.label}>Date (YYYY-MM-DD)</Text>
            <TextInput value={date} onChangeText={setDate} style={styles.input} placeholder="2026-02-15" />

            <Text style={styles.label}>Time (24-hour, HH:MM)</Text>
            <TextInput value={time} onChangeText={setTime} style={styles.input} placeholder="14:00" />

            <Text style={styles.label}>Looking for</Text>
            <View style={styles.wrap}>
              {lookingForOptions.map((option) => (
                <TagChip
                  key={option}
                  label={option}
                  selected={lookingFor === option}
                  onPress={() => setLookingFor(option)}
                />
              ))}
            </View>

            <Text style={styles.label}>Activity intent tags</Text>
            <View style={styles.wrap}>
              {intentTagOptions.map((tag) => (
                <TagChip
                  key={tag}
                  label={tag}
                  selected={intentTags.includes(tag)}
                  onPress={() => toggleListItem(tag, intentTags, setIntentTags)}
                />
              ))}
            </View>

            <Text style={styles.label}>Skills</Text>
            <View style={styles.wrap}>
              {skillOptions.map((skill) => (
                <TagChip
                  key={skill}
                  label={skill}
                  selected={skills.includes(skill)}
                  onPress={() => toggleListItem(skill, skills, setSkills)}
                />
              ))}
            </View>

            <Text style={styles.label}>Pair or Group</Text>
            <View style={styles.wrap}>
              {(['Pair', 'Group'] as GroupPreference[]).map((option) => (
                <TagChip
                  key={option}
                  label={option}
                  selected={groupPreference === option}
                  onPress={() => setGroupPreference(option)}
                />
              ))}
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Optional verification uploads</Text>
            <PrimaryButton
              title={ticketVerificationUri ? 'Ticket verified (mock)' : 'Upload ticket verification (mock)'}
              variant="secondary"
              onPress={() => setTicketVerificationUri('mock://ticket_verified')}
            />
            <PrimaryButton
              title={idVerificationUri ? 'ID verified (mock)' : 'Upload ID verification (mock)'}
              variant="secondary"
              onPress={() => setIdVerificationUri('mock://id_verified')}
            />
          </View>

          <PrimaryButton title="Confirm & Register Slot" onPress={handleConfirm} />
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
    paddingBottom: 120,
  },
  headerCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    backgroundColor: colors.surface,
    gap: spacing.xs,
  },
  poiTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  poiSubtitle: {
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
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: '#FCFCFD',
    color: colors.text,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 1,
    fontSize: 14,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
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
