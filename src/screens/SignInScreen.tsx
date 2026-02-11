import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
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
import { SocialButton } from '../components/SocialButton';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';
import { AuthStackParamList } from '../navigation/types';

type Props = NativeStackScreenProps<AuthStackParamList, 'SignIn'>;

export const SignInScreen = ({ navigation }: Props) => {
  const { signIn, demoSignIn } = useAppContext();

  const [email, setEmail] = useState(demoSignIn.email);
  const [password, setPassword] = useState(demoSignIn.password);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSocialPress = (provider: string) => {
    Alert.alert('Mock social login', `${provider} sign-in is a prototype-only action.`);
  };

  const handleSignIn = () => {
    setErrorMessage(null);
    const result = signIn(email, password);
    if (!result.success) {
      setErrorMessage(result.message ?? 'Unable to sign in.');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.select({ ios: 'padding', android: undefined })}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
          <View style={styles.hero}>
            <Text style={styles.title}>TripPair</Text>
            <Text style={styles.subtitle}>
              Find a companion for a specific place and exact time window.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Sign in</Text>

            <Text style={styles.label}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              placeholder="you@email.com"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Password"
              placeholderTextColor="#9CA3AF"
              style={styles.input}
            />

            {errorMessage ? <Text style={styles.error}>{errorMessage}</Text> : null}

            <PrimaryButton title="Sign In" onPress={handleSignIn} />

            <View style={styles.separatorRow}>
              <View style={styles.separator} />
              <Text style={styles.separatorText}>or</Text>
              <View style={styles.separator} />
            </View>

            <View style={styles.socialGroup}>
              <SocialButton provider="Google" onPress={() => handleSocialPress('Google')} />
              <SocialButton provider="Apple" onPress={() => handleSocialPress('Apple')} />
              <SocialButton provider="Facebook" onPress={() => handleSocialPress('Facebook')} />
            </View>

            <Text style={styles.demoHint}>
              Demo credentials prefilled: {demoSignIn.email} / {demoSignIn.password}
            </Text>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerLabel}>First time here?</Text>
            <PrimaryButton
              title="Create Account"
              onPress={() => navigation.navigate('Signup')}
              variant="secondary"
            />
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
  scrollContent: {
    padding: spacing.lg,
    gap: spacing.lg,
  },
  hero: {
    gap: spacing.xs,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    color: colors.text,
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '700',
    marginBottom: spacing.xs,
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
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 2,
    fontSize: 15,
    color: colors.text,
  },
  separatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginVertical: spacing.sm,
  },
  separator: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: colors.border,
  },
  separatorText: {
    color: colors.mutedText,
    fontSize: 12,
    textTransform: 'uppercase',
  },
  socialGroup: {
    gap: spacing.sm,
  },
  demoHint: {
    marginTop: spacing.sm,
    color: colors.mutedText,
    fontSize: 12,
  },
  footer: {
    gap: spacing.sm,
  },
  footerLabel: {
    color: colors.text,
    fontWeight: '600',
    textAlign: 'center',
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    marginTop: spacing.xs,
  },
});
