export type AuthStackParamList = {
  SignIn: undefined;
  Signup: undefined;
};

export type MainTabParamList = {
  Explore: undefined;
  Map: undefined;
  Profile: undefined;
};

export type AppStackParamList = {
  MainTabs: undefined;
  PoiDetail: { poiId: string };
  JoinVisit: { poiId: string };
  Participants: { poiId: string; date: string; time: string };
  Conversations: undefined;
  ChatThread: { chatId: string };
  ReviewVisit: { registrationId: string };
};
