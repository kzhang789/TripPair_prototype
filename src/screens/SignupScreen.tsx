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
  genderOptions,
  interestOptions,
  personalityOptions,
} from '../data/mockData';
import { AuthStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';
import { GenderOption } from '../types/models';

type Props = NativeStackScreenProps<AuthStackParamList, 'Signup'>;

const mockProfileImages = [
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1528892952291-009c663ce843?auto=format&fit=crop&w=400&q=80',
];

export const SignupScreen = (_: Props) => {
  const { completeSignup } = useAppContext();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nationality, setNationality] = useState('');
  const [gender, setGender] = useState<GenderOption>('Female');
  const [languagesText, setLanguagesText] = useState('English');
  const [interests, setInterests] = useState<string[]>([]);
  const [personalityTag, setPersonalityTag] = useState('Friendly');
  const [photoUri, setPhotoUri] = useState<string | undefined>(undefined);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const canSubmit = useMemo(
    () =>
      name.trim().length > 1 &&
      email.includes('@') &&
      password.trim().length >= 4 &&
      nationality.trim().length > 1 &&
      interests.length > 0,
    [email, interests.length, name, nationality, password]
  );

  const toggleInterest = (interest: string) => {
    setInterests((previous) => {
      const exists = previous.includes(interest);
      if (exists) {
        return previous.filter((item) => item !== interest);
      }

      if (previous.length >= 5) {
        Alert.alert('Interest limit', 'You can select up to 5 interests.');
        return previous;
      }

      return [...previous, interest];
    });
  };

  const handlePhotoUpload = () => {
    const image = mockProfileImages[Math.floor(Math.random() * mockProfileImages.length)];
    setPhotoUri(image);
    Alert.alert('Photo uploaded', 'Profile photo added in local mock state.');
  };

  const handleCreateAccount = () => {
    if (!canSubmit) {
      setErrorMessage('Please fill all required fields and choose at least one interest.');
      return;
    }

    const result = completeSignup({
      name: name.trim(),
      email: email.trim(),
      password: password.trim(),
      nationality: nationality.trim(),
      gender,
      languages: languagesText
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),
      interests,
      personalityTag,
      photoUri,
    });

    if (!result.success) {
      setErrorMessage(result.message ?? 'Unable to create account.');
      return;
    }

    setErrorMessage(null);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.select({ ios: 'padding', android: undefined })}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.headerTitle}>Create your TripPair profile</Text>
          <Text style={styles.headerSubtitle}>
            This first-time setup powers intent-based matching for specific places and exact time windows.
          </Text>

          <View style={styles.card}>
            <Text style={styles.label}>Name *</Text>
            <TextInput
              value={name}
              onChangeText={setName}
              placeholder="Your full name"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />

            <Text style={styles.label}>Email *</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="name@email.com"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />

            <Text style={styles.label}>Password *</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="At least 4 characters"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />

            <Text style={styles.label}>Nationality *</Text>
            <TextInput
              value={nationality}
              onChangeText={setNationality}
              placeholder="e.g. USA"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />

            <Text style={styles.label}>Gender</Text>
            <View style={styles.wrap}>
              {genderOptions.map((option) => (
                <TagChip
                  key={option}
                  label={option}
                  selected={gender === option}
                  onPress={() => setGender(option)}
                />
              ))}
            </View>

            <Text style={styles.label}>Languages spoken (comma-separated)</Text>
            <TextInput
              value={languagesText}
              onChangeText={setLanguagesText}
              placeholder="English, Spanish, Japanese"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />

            <Text style={styles.label}>Interests (up to 5) *</Text>
            <View style={styles.wrap}>
              {interestOptions.map((interest) => (
                <TagChip
                  key={interest}
                  label={interest}
                  selected={interests.includes(interest)}
                  onPress={() => toggleInterest(interest)}
                />
              ))}
            </View>

            <Text style={styles.label}>Personality tag</Text>
            <View style={styles.wrap}>
              {personalityOptions.map((option) => (
                <TagChip
                  key={option}
                  label={option}
                  selected={personalityTag === option}
                  onPress={() => setPersonalityTag(option)}
                />
              ))}
            </View>

            <Text style={styles.label}>Profile photo (optional)</Text>
            <PrimaryButton
              title={photoUri ? 'Replace Photo (Mock Upload)' : 'Upload Photo (Mock)'}
              onPress={handlePhotoUpload}
              variant="secondary"
            />
            {photoUri ? <Text style={styles.photoText}>Photo saved for this prototype account.</Text> : null}

            {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}

            <PrimaryButton title="Create Account" onPress={handleCreateAccount} disabled={!canSubmit} />
          </View>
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
  },
  headerTitle: {
    color: colors.text,
    fontSize: 25,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 21,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.sm,
  },
  label: {
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
    marginTop: spacing.xs,
  },
  input: {
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: '#FCFCFD',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 1,
    color: colors.text,
    fontSize: 15,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  photoText: {
    color: colors.success,
    fontSize: 12,
    fontWeight: '600',
  },
  error: {
    color: colors.danger,
    fontSize: 13,
  },
});
