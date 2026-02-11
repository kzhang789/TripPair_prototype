import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';

export const MapScreen = () => {
  const navigation = useNavigation<NativeStackNavigationProp<AppStackParamList>>();
  const { nearbyAvailability, getUserById, getPoiById, currentUser, connectWithParticipant } =
    useAppContext();
  const [locationEnabled, setLocationEnabled] = useState(false);

  const handleConnect = (hostUserId: string, poiId: string) => {
    const chatId = connectWithParticipant(hostUserId, { poiId });
    if (!chatId) {
      Alert.alert('Unavailable', 'Cannot connect to this user right now.');
      return;
    }
    navigation.navigate('ChatThread', { chatId });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Real-time availability map</Text>
        <Text style={styles.subtitle}>
          Enable location to discover nearby users/groups who are going now, already on site, or starting soon.
        </Text>

        <View style={styles.toggleCard}>
          <View style={styles.toggleTextWrap}>
            <Text style={styles.toggleTitle}>Location services</Text>
            <Text style={styles.toggleDescription}>
              Mock toggle for prototype discovery in the Los Angeles area.
            </Text>
          </View>
          <Switch value={locationEnabled} onValueChange={setLocationEnabled} />
        </View>

        {!locationEnabled ? (
          <View style={styles.disabledCard}>
            <Text style={styles.disabledText}>
              Turn on location to view nearby TripPair users and groups.
            </Text>
          </View>
        ) : (
          nearbyAvailability.map((entry) => {
            const user = getUserById(entry.hostUserId);
            const poi = getPoiById(entry.poiId);
            const isCurrentUser = entry.hostUserId === currentUser?.id;

            return (
              <View key={entry.id} style={styles.card}>
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{user?.name ?? 'Traveler'}</Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusLabel}>{entry.status}</Text>
                  </View>
                </View>

                <Text style={styles.metaText}>{poi?.name ?? 'Unknown destination'}</Text>
                <Text style={styles.metaText}>
                  {entry.distanceKm.toFixed(1)} km away · {entry.isGroup ? 'Group' : 'Pair'} · {entry.openSlots} open
                  slot(s)
                </Text>

                {isCurrentUser ? (
                  <View style={styles.youBadge}>
                    <Text style={styles.youLabel}>You</Text>
                  </View>
                ) : (
                  <Pressable
                    onPress={() => handleConnect(entry.hostUserId, entry.poiId)}
                    style={({ pressed }) => [styles.connectButton, pressed ? styles.pressed : undefined]}
                  >
                    <Text style={styles.connectLabel}>Connect</Text>
                  </Pressable>
                )}
              </View>
            );
          })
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
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 20,
  },
  toggleCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.sm,
  },
  toggleTextWrap: {
    flex: 1,
    gap: spacing.xs,
  },
  toggleTitle: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '700',
  },
  toggleDescription: {
    color: colors.mutedText,
    fontSize: 12,
  },
  disabledCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.lg,
  },
  disabledText: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 21,
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: spacing.xs,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  statusBadge: {
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    backgroundColor: colors.primarySoft,
  },
  statusLabel: {
    color: colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  metaText: {
    color: colors.mutedText,
    fontSize: 13,
  },
  connectButton: {
    marginTop: spacing.sm,
    borderRadius: radius.md,
    backgroundColor: colors.primary,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  connectLabel: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  youBadge: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
    borderRadius: radius.md,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    backgroundColor: '#DCFCE7',
  },
  youLabel: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '700',
  },
  pressed: {
    opacity: 0.8,
  },
});
