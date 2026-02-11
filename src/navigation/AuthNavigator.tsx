import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { SignInScreen } from '../screens/SignInScreen';
import { SignupScreen } from '../screens/SignupScreen';
import { AuthStackParamList } from './types';

const Stack = createNativeStackNavigator<AuthStackParamList>();

export const AuthNavigator = () => (
  <Stack.Navigator
    initialRouteName="SignIn"
    screenOptions={{
      headerShadowVisible: false,
      contentStyle: { backgroundColor: '#F7F8FA' },
    }}
  >
    <Stack.Screen name="SignIn" component={SignInScreen} options={{ headerShown: false }} />
    <Stack.Screen
      name="Signup"
      component={SignupScreen}
      options={{ title: 'Create account', headerBackTitle: 'Back' }}
    />
  </Stack.Navigator>
);
