import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ParticipantCard } from '../components/ParticipantCard';
import { TagChip } from '../components/TagChip';
import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, spacing } from '../theme';
import { GenderOption, VisitRegistration } from '../types/models';
import { compareDateTimesAsc } from '../utils/date';

type Props = NativeStackScreenProps<AppStackParamList, 'Participants'>;

type RegistrationWithUser = VisitRegistration & {
  userName: string;
  userPhotoUri?: string;
  userGender: GenderOption;
  isCurrentUser: boolean;
};

export const ParticipantListScreen = ({ route, navigation }: Props) => {
  const { poiId, date, time } = route.params;
  const { currentUser, getPoiById, getUserById, visitRegistrations, connectWithParticipant } =
    useAppContext();

  const poi = getPoiById(poiId);

  const dateTimeOptions = useMemo(() => {
    const map = new Map<string, { label: string; date: string; time: string }>();
    visitRegistrations
      .filter((registration) => registration.poiId === poiId)
      .forEach((registration) => {
        const key = `${registration.date}_${registration.time}`;
        map.set(key, {
          label: `${registration.date} ${registration.time}`,
          date: registration.date,
          time: registration.time,
        });
      });
    return Array.from(map.values()).sort(compareDateTimesAsc);
  }, [poiId, visitRegistrations]);

  const [genderFilter, setGenderFilter] = useState<'All' | GenderOption>('All');
  const [dateTimeFilter, setDateTimeFilter] = useState<string>(`${date}_${time}`);
  const [intentFilter, setIntentFilter] = useState<string>('All');

  const registrations = useMemo<RegistrationWithUser[]>(() => {
    return visitRegistrations
      .filter((registration) => registration.poiId === poiId)
      .map((registration) => {
        const user = getUserById(registration.userId);
        return {
          ...registration,
          userName: user?.name ?? 'Unknown user',
          userPhotoUri: user?.photoUri,
          userGender: user?.gender ?? 'Prefer not to say',
          isCurrentUser: registration.userId === currentUser?.id,
        };
      });
  }, [currentUser?.id, getUserById, poiId, visitRegistrations]);

  const intentOptions = useMemo(() => {
    const values = new Set<string>();
    registrations.forEach((registration) => {
      registration.intentTags.forEach((tag) => values.add(tag));
    });
    return ['All', ...Array.from(values)];
  }, [registrations]);

  const filteredRegistrations = useMemo(
    () =>
      registrations.filter((registration) => {
        if (dateTimeFilter !== 'All') {
          const expected = `${registration.date}_${registration.time}`;
          if (expected !== dateTimeFilter) {
            return false;
          }
        }

        if (genderFilter !== 'All' && registration.userGender !== genderFilter) {
          return false;
        }

        if (intentFilter !== 'All' && !registration.intentTags.includes(intentFilter)) {
          return false;
        }

        return true;
      }),
    [dateTimeFilter, genderFilter, intentFilter, registrations]
  );

  const handleConnect = (registration: RegistrationWithUser) => {
    const chatId = connectWithParticipant(registration.userId, {
      poiId,
      date: registration.date,
      time: registration.time,
    });

    if (!chatId) {
      Alert.alert('Unable to connect', 'You cannot connect to this participant right now.');
      return;
    }

    navigation.navigate('ChatThread', { chatId });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>{poi?.name ?? 'Participants'}</Text>
          <Text style={styles.subtitle}>
            Filter by gender, date/time, and intent to find the best companion match.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Filter by date/time</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalWrap}>
              <TagChip
                label="All"
                selected={dateTimeFilter === 'All'}
                onPress={() => setDateTimeFilter('All')}
              />
              {dateTimeOptions.map((option) => {
                const key = `${option.date}_${option.time}`;
                return (
                  <TagChip
                    key={key}
                    label={option.label}
                    selected={dateTimeFilter === key}
                    onPress={() => setDateTimeFilter(key)}
                  />
                );
              })}
            </View>
          </ScrollView>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Filter by gender</Text>
          <View style={styles.wrap}>
            {(['All', 'Male', 'Female', 'Non-binary', 'Prefer not to say'] as const).map(
              (option) => (
                <TagChip
                  key={option}
                  label={option}
                  selected={genderFilter === option}
                  onPress={() => setGenderFilter(option)}
                />
              )
            )}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Filter by intent</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.horizontalWrap}>
              {intentOptions.map((intent) => (
                <TagChip
                  key={intent}
                  label={intent}
                  selected={intentFilter === intent}
                  onPress={() => setIntentFilter(intent)}
                />
              ))}
            </View>
          </ScrollView>
        </View>

        {filteredRegistrations.length === 0 ? (
          <Text style={styles.empty}>No participants match your filters.</Text>
        ) : (
          filteredRegistrations.map((registration) => (
            <ParticipantCard
              key={registration.id}
              name={registration.userName}
              avatarUri={registration.userPhotoUri}
              date={registration.date}
              time={registration.time}
              intentTags={registration.intentTags}
              skills={registration.skills}
              groupPreference={registration.groupPreference}
              isCurrentUser={registration.isCurrentUser}
              onConnect={() => handleConnect(registration)}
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
    gap: spacing.md,
    paddingBottom: 120,
  },
  header: {
    gap: spacing.xs,
  },
  title: {
    color: colors.text,
    fontSize: 21,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 20,
  },
  section: {
    gap: spacing.sm,
  },
  sectionLabel: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '700',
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
  empty: {
    color: colors.mutedText,
    fontSize: 14,
  },
});
