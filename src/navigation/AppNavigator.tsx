import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

import { useAppContext } from '../state/AppContext';
import { ChatThreadScreen } from '../screens/ChatThreadScreen';
import { ConversationsScreen } from '../screens/ConversationsScreen';
import { JoinVisitScreen } from '../screens/JoinVisitScreen';
import { ParticipantListScreen } from '../screens/ParticipantListScreen';
import { PoiDetailScreen } from '../screens/PoiDetailScreen';
import { ReviewScreen } from '../screens/ReviewScreen';
import { AuthNavigator } from './AuthNavigator';
import { MainTabsNavigator } from './MainTabsNavigator';
import { AppStackParamList } from './types';

const Stack = createNativeStackNavigator<AppStackParamList>();

const SignedInNavigator = () => (
  <Stack.Navigator
    initialRouteName="MainTabs"
    screenOptions={{
      headerShadowVisible: false,
      contentStyle: { backgroundColor: '#F7F8FA' },
    }}
  >
    <Stack.Screen name="MainTabs" component={MainTabsNavigator} options={{ headerShown: false }} />
    <Stack.Screen name="PoiDetail" component={PoiDetailScreen} options={{ title: 'Destination details' }} />
    <Stack.Screen name="JoinVisit" component={JoinVisitScreen} options={{ title: 'Join this visit' }} />
    <Stack.Screen
      name="Participants"
      component={ParticipantListScreen}
      options={{ title: 'Participants in this slot' }}
    />
    <Stack.Screen name="Conversations" component={ConversationsScreen} options={{ title: 'All conversations' }} />
    <Stack.Screen name="ChatThread" component={ChatThreadScreen} options={{ title: 'TripPair chat' }} />
    <Stack.Screen name="ReviewVisit" component={ReviewScreen} options={{ title: 'Leave feedback' }} />
  </Stack.Navigator>
);

export const AppNavigator = () => {
  const { isAuthenticated } = useAppContext();
  return isAuthenticated ? <SignedInNavigator /> : <AuthNavigator />;
};
