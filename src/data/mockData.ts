import {
  AppCategory,
  ChatThread,
  GenderOption,
  NearbyAvailability,
  Poi,
  Review,
  User,
  VisitRegistration,
} from '../types/models';
import { daysFromNow, nowIso, toIsoDate } from '../utils/date';

const getUpcomingSunday = (): string => {
  const date = new Date();
  const day = date.getDay();
  const daysUntilSunday = day === 0 ? 7 : 7 - day;
  date.setDate(date.getDate() + daysUntilSunday);
  date.setHours(0, 0, 0, 0);
  return toIsoDate(date);
};

export const categoryOptions: AppCategory[] = [
  'Travel / Places of Interest',
  'Sports',
  'Events',
  'Local Experiences',
];

export const interestOptions = [
  'Animal lover',
  'Foodie',
  'Hiking',
  'Biking',
  'Camping',
  'Digital nomad',
  'Budget travel',
  'Theme parks',
  'Photography',
  'Live music',
  'Museums',
  'Coffee hopping',
];

export const personalityOptions = ['Introvert', 'Friendly', 'Planner', 'Spontaneous'];

export const genderOptions: GenderOption[] = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

export const lookingForOptions = ['Guys', 'Girls', 'Everyone'] as const;

export const intentTagOptions = [
  'Take photos',
  'Ride rides',
  'Share meals',
  'Explore together',
  'Networking',
];

export const skillOptions = [
  'Photographer',
  'Disney expert',
  'Athlete',
  'Foodie',
  'Local guide',
  'Planner',
];

export const demoCredentials = {
  email: 'alex@trippair.app',
  password: 'demo1234',
};

export const initialUsers: User[] = [
  {
    id: 'u_alex',
    name: 'Alex Chen',
    email: demoCredentials.email,
    password: demoCredentials.password,
    nationality: 'USA',
    gender: 'Male',
    languages: ['English', 'Mandarin'],
    interests: ['Theme parks', 'Photography', 'Foodie'],
    personalityTag: 'Friendly',
    photoUri:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'u_mia',
    name: 'Mia Rodriguez',
    email: 'mia@trippair.app',
    password: 'pass1234',
    nationality: 'Mexico',
    gender: 'Female',
    languages: ['Spanish', 'English'],
    interests: ['Foodie', 'Museums', 'Coffee hopping'],
    personalityTag: 'Planner',
    photoUri:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'u_jordan',
    name: 'Jordan Lee',
    email: 'jordan@trippair.app',
    password: 'pass1234',
    nationality: 'South Korea',
    gender: 'Non-binary',
    languages: ['Korean', 'English'],
    interests: ['Digital nomad', 'Live music', 'Photography'],
    personalityTag: 'Spontaneous',
    photoUri:
      'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'u_sam',
    name: 'Sam Patel',
    email: 'sam@trippair.app',
    password: 'pass1234',
    nationality: 'India',
    gender: 'Male',
    languages: ['English', 'Hindi'],
    interests: ['Hiking', 'Biking', 'Athlete'],
    personalityTag: 'Introvert',
    photoUri:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
  },
  {
    id: 'u_zoe',
    name: 'Zoe Martin',
    email: 'zoe@trippair.app',
    password: 'pass1234',
    nationality: 'France',
    gender: 'Female',
    languages: ['French', 'English'],
    interests: ['Budget travel', 'Camping', 'Foodie'],
    personalityTag: 'Friendly',
    photoUri:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
  },
];

export const initialPois: Poi[] = [
  {
    id: 'poi_disney_ca',
    category: 'Travel / Places of Interest',
    name: 'Disney California Adventure',
    shortDescription: 'Thrill rides, Pixar Pier, and magic for a half-day adventure.',
    longDescription:
      'Perfect for a single-stop visit when you want focused fun. Best for pairing travelers who enjoy rides, snacks, and taking photos across themed zones.',
    bestSeason: 'Spring',
    baseRating: 4.7,
    imageUri:
      'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&w=1200&q=80',
    location: 'Anaheim, CA',
    timeOfDay: 'Afternoon',
  },
  {
    id: 'poi_griffith',
    category: 'Travel / Places of Interest',
    name: 'Griffith Observatory',
    shortDescription: 'Iconic city views, planetarium vibes, and sunset photo spots.',
    longDescription:
      'A favorite LA stop for travelers looking for astronomy exhibits and skyline panoramas. Great for quick visits around sunrise or golden hour.',
    bestSeason: 'Fall',
    baseRating: 4.6,
    imageUri:
      'https://images.unsplash.com/photo-1618172193763-c511deb635ca?auto=format&fit=crop&w=1200&q=80',
    location: 'Los Feliz, Los Angeles',
    timeOfDay: 'Evening',
  },
  {
    id: 'poi_pickleball_sm',
    category: 'Sports',
    name: 'Santa Monica Pickleball Courts',
    shortDescription: 'Casual games with ocean breeze and fast partner rotation.',
    longDescription:
      'Ideal for quick active meetups. Skill-mixed pairings are common and players can form doubles groups in minutes.',
    bestSeason: 'Summer',
    baseRating: 4.4,
    imageUri:
      'https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=80',
    location: 'Santa Monica, Los Angeles',
    timeOfDay: 'Morning',
  },
  {
    id: 'poi_hollywood_bowl',
    category: 'Events',
    name: 'Hollywood Bowl Concert Night',
    shortDescription: 'Open-air concert energy with skyline ambiance.',
    longDescription:
      'TripPair users coordinate exact showtimes and pair up for music nights, especially when attending solo.',
    bestSeason: 'Summer',
    baseRating: 4.5,
    imageUri:
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=1200&q=80',
    location: 'Hollywood, Los Angeles',
    timeOfDay: 'Evening',
  },
  {
    id: 'poi_the_broad',
    category: 'Events',
    name: 'The Broad Museum',
    shortDescription: 'Modern art highlights with quick timed-entry visits.',
    longDescription:
      'A strong destination for thoughtful conversation and networking with art-minded locals and travelers.',
    bestSeason: 'Winter',
    baseRating: 4.3,
    imageUri:
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80',
    location: 'Downtown Los Angeles',
    timeOfDay: 'Afternoon',
  },
  {
    id: 'poi_grand_central_market',
    category: 'Local Experiences',
    name: 'Grand Central Market Food Crawl',
    shortDescription: 'One-stop tasting route for LA street food favorites.',
    longDescription:
      'Great for foodie pairs and small groups who want quick variety and social dining without planning a full day itinerary.',
    bestSeason: 'All year',
    baseRating: 4.8,
    imageUri:
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    location: 'Downtown Los Angeles',
    timeOfDay: 'Evening',
  },
  {
    id: 'poi_runyon',
    category: 'Travel / Places of Interest',
    name: 'Runyon Canyon Morning Loop',
    shortDescription: 'Scenic city hike perfect for sunrise meetups.',
    longDescription:
      'Quick-intent hiking sessions for visitors and locals looking for fitness, views, and social trail company.',
    bestSeason: 'Spring',
    baseRating: 4.2,
    imageUri:
      'https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=80',
    location: 'Hollywood Hills, Los Angeles',
    timeOfDay: 'Morning',
  },
];

const upcomingSunday = getUpcomingSunday();

export const initialVisitRegistrations: VisitRegistration[] = [
  {
    id: 'visit_1',
    poiId: 'poi_disney_ca',
    userId: 'u_mia',
    date: upcomingSunday,
    time: '14:00',
    lookingFor: 'Everyone',
    intentTags: ['Take photos', 'Ride rides'],
    skills: ['Photographer', 'Disney expert'],
    groupPreference: 'Pair',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_2',
    poiId: 'poi_disney_ca',
    userId: 'u_jordan',
    date: upcomingSunday,
    time: '14:00',
    lookingFor: 'Everyone',
    intentTags: ['Ride rides', 'Explore together'],
    skills: ['Planner'],
    groupPreference: 'Group',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_3',
    poiId: 'poi_griffith',
    userId: 'u_sam',
    date: daysFromNow(1),
    time: '09:00',
    lookingFor: 'Everyone',
    intentTags: ['Take photos', 'Explore together'],
    skills: ['Local guide'],
    groupPreference: 'Pair',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_4',
    poiId: 'poi_grand_central_market',
    userId: 'u_zoe',
    date: daysFromNow(0),
    time: '19:00',
    lookingFor: 'Girls',
    intentTags: ['Share meals', 'Explore together'],
    skills: ['Foodie'],
    groupPreference: 'Group',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_5',
    poiId: 'poi_the_broad',
    userId: 'u_mia',
    date: daysFromNow(2),
    time: '13:00',
    lookingFor: 'Everyone',
    intentTags: ['Networking', 'Explore together'],
    skills: ['Planner'],
    groupPreference: 'Pair',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_6',
    poiId: 'poi_hollywood_bowl',
    userId: 'u_jordan',
    date: daysFromNow(3),
    time: '20:00',
    lookingFor: 'Everyone',
    intentTags: ['Explore together', 'Networking'],
    skills: ['Local guide'],
    groupPreference: 'Group',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_7',
    poiId: 'poi_pickleball_sm',
    userId: 'u_sam',
    date: daysFromNow(1),
    time: '08:00',
    lookingFor: 'Everyone',
    intentTags: ['Explore together'],
    skills: ['Athlete'],
    groupPreference: 'Group',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_8',
    poiId: 'poi_runyon',
    userId: 'u_zoe',
    date: daysFromNow(2),
    time: '07:30',
    lookingFor: 'Everyone',
    intentTags: ['Take photos', 'Explore together'],
    skills: ['Athlete'],
    groupPreference: 'Pair',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_9',
    poiId: 'poi_disney_ca',
    userId: 'u_alex',
    date: daysFromNow(-7),
    time: '15:00',
    lookingFor: 'Everyone',
    intentTags: ['Ride rides', 'Share meals'],
    skills: ['Disney expert'],
    groupPreference: 'Pair',
    createdAt: nowIso(),
    isReviewed: false,
  },
  {
    id: 'visit_10',
    poiId: 'poi_disney_ca',
    userId: 'u_alex',
    date: upcomingSunday,
    time: '14:00',
    lookingFor: 'Everyone',
    intentTags: ['Take photos', 'Ride rides'],
    skills: ['Photographer'],
    groupPreference: 'Group',
    createdAt: nowIso(),
    isReviewed: false,
  },
];

export const initialChats: ChatThread[] = [
  {
    id: 'chat_1',
    participantIds: ['u_alex', 'u_mia'],
    poiId: 'poi_disney_ca',
    date: upcomingSunday,
    time: '14:00',
    isGroup: false,
    maxParticipants: 2,
    status: 'Active',
    updatedAt: nowIso(),
    messages: [
      {
        id: 'msg_1',
        senderId: 'u_mia',
        text: 'Hey Alex! I can meet at Disney near Pixar Pier entrance.',
        createdAt: nowIso(),
      },
      {
        id: 'msg_2',
        senderId: 'u_alex',
        text: 'Perfect. Let’s prioritize rides first, then photos before sunset.',
        createdAt: nowIso(),
      },
    ],
  },
  {
    id: 'chat_2',
    participantIds: ['u_alex', 'u_jordan', 'u_sam'],
    title: 'Morning Pickleball Squad',
    poiId: 'poi_pickleball_sm',
    date: daysFromNow(1),
    time: '08:00',
    isGroup: true,
    maxParticipants: 6,
    status: 'Active',
    updatedAt: nowIso(),
    messages: [
      {
        id: 'msg_3',
        senderId: 'u_jordan',
        text: 'I can bring extra paddles if needed.',
        createdAt: nowIso(),
      },
    ],
  },
];

export const initialReviews: Review[] = [
  {
    id: 'review_1',
    type: 'destination',
    targetPoiId: 'poi_disney_ca',
    authorUserId: 'u_mia',
    rating: 5,
    comment: 'Great pairing experience and smooth meetup spot.',
    createdAt: nowIso(),
  },
  {
    id: 'review_2',
    type: 'destination',
    targetPoiId: 'poi_griffith',
    authorUserId: 'u_jordan',
    rating: 4,
    comment: 'Sunset timing was perfect, easy to meet people.',
    createdAt: nowIso(),
  },
  {
    id: 'review_3',
    type: 'companion',
    targetUserId: 'u_alex',
    authorUserId: 'u_mia',
    rating: 5,
    comment: 'Super friendly and organized.',
    createdAt: nowIso(),
  },
  {
    id: 'review_4',
    type: 'companion',
    targetUserId: 'u_mia',
    authorUserId: 'u_alex',
    rating: 5,
    comment: 'Amazing planning and fun energy.',
    createdAt: nowIso(),
  },
];

export const initialNearbyAvailability: NearbyAvailability[] = [
  {
    id: 'nearby_1',
    hostUserId: 'u_mia',
    poiId: 'poi_griffith',
    status: 'Going now',
    distanceKm: 1.2,
    isGroup: false,
    openSlots: 1,
  },
  {
    id: 'nearby_2',
    hostUserId: 'u_sam',
    poiId: 'poi_pickleball_sm',
    status: 'On site',
    distanceKm: 2.8,
    isGroup: true,
    openSlots: 3,
  },
  {
    id: 'nearby_3',
    hostUserId: 'u_zoe',
    poiId: 'poi_grand_central_market',
    status: 'Starting in 1 hour',
    distanceKm: 0.9,
    isGroup: true,
    openSlots: 2,
  },
];
