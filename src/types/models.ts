export type AppCategory =
  | 'Travel / Places of Interest'
  | 'Sports'
  | 'Events'
  | 'Local Experiences';

export type LookingFor = 'Guys' | 'Girls' | 'Everyone';
export type GroupPreference = 'Pair' | 'Group';
export type ChatStatus = 'Active' | 'Full' | 'On Site' | 'Closed';
export type NearbyStatus = 'Going now' | 'On site' | 'Starting in 1 hour';
export type TimeOfDay = 'Morning' | 'Afternoon' | 'Evening' | 'Night';
export type GenderOption = 'Male' | 'Female' | 'Non-binary' | 'Prefer not to say';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  nationality: string;
  gender: GenderOption;
  languages: string[];
  interests: string[];
  personalityTag: string;
  photoUri?: string;
}

export interface Poi {
  id: string;
  category: AppCategory;
  name: string;
  shortDescription: string;
  longDescription: string;
  bestSeason: string;
  baseRating: number;
  imageUri: string;
  location: string;
  timeOfDay: TimeOfDay;
}

export interface VisitRegistration {
  id: string;
  poiId: string;
  userId: string;
  date: string;
  time: string;
  lookingFor: LookingFor;
  intentTags: string[];
  skills: string[];
  groupPreference: GroupPreference;
  ticketVerificationUri?: string;
  idVerificationUri?: string;
  createdAt: string;
  isReviewed: boolean;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text: string;
  createdAt: string;
}

export interface ChatThread {
  id: string;
  participantIds: string[];
  title?: string;
  poiId?: string;
  date?: string;
  time?: string;
  isGroup: boolean;
  maxParticipants: number;
  status: ChatStatus;
  messages: ChatMessage[];
  updatedAt: string;
}

export interface Review {
  id: string;
  type: 'destination' | 'companion';
  targetPoiId?: string;
  targetUserId?: string;
  authorUserId: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface NearbyAvailability {
  id: string;
  hostUserId: string;
  poiId: string;
  status: NearbyStatus;
  distanceKm: number;
  isGroup: boolean;
  openSlots: number;
}

export interface SignupPayload {
  name: string;
  email: string;
  password: string;
  nationality: string;
  gender: GenderOption;
  languages: string[];
  interests: string[];
  personalityTag: string;
  photoUri?: string;
}

export interface JoinVisitPayload {
  poiId: string;
  date: string;
  time: string;
  lookingFor: LookingFor;
  intentTags: string[];
  skills: string[];
  groupPreference: GroupPreference;
  ticketVerificationUri?: string;
  idVerificationUri?: string;
}
