import 'react-native-gesture-handler';

import { StatusBar } from 'expo-status-bar';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AppNavigator } from './src/navigation/AppNavigator';
import { AppProvider } from './src/state/AppContext';

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#F7F8FA',
  },
};

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <AppProvider>
        <NavigationContainer theme={navigationTheme}>
          <AppNavigator />
          <StatusBar style="dark" />
        </NavigationContainer>
      </AppProvider>
    </GestureHandlerRootView>
  );
}
