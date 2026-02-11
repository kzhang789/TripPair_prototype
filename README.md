# TripPair Mobile Prototype (Expo + React Native)

TripPair is a mobile-first prototype for solo travelers and local residents to pair for **single-stop visits** at exact destinations and specific date/time windows.

Unlike traditional travel buddy apps focused on multi-day itineraries, TripPair is designed around:

- exact place
- exact time
- intent-driven matching
- real-time availability

This prototype is intentionally local-only (no backend) and uses mock JSON data + React state.

## Tech stack

- Expo SDK 54
- React Native + TypeScript
- React Navigation (native stack + bottom tabs)
- Local state via React Context

## Implemented feature flows

### 1) Authentication

- Sign In screen with email/password
- Mock social login buttons (Google, Apple, Facebook)
- Create Account entry point
- First-time signup collects:
  - nationality
  - gender
  - languages
  - up to 5 interests
  - personality tag
  - optional profile photo upload (mock)

### 2) Main Explore (Los Angeles)

- Category tabs:
  - Travel / Places of Interest
  - Sports
  - Events
  - Local Experiences
- Scrollable POI cards with:
  - image
  - name
  - short description
  - best season
  - rating
  - total signed-up count
  - destination review count

### 3) Filtering / sorting

- Sort: popularity, rating, date
- Filter: date, category, time of day

### 4) Destination signup flow

- POI detail screen
- Join This Visit form:
  - date
  - time
  - looking for: Guys / Girls / Everyone
  - intent tags
  - skills
  - Pair or Group
  - optional ticket + ID verification uploads (mock)
- Registration stored in local state

### 5) Participant list for same destination/slot

- Shows avatar, name, date/time, intent tags, skills, pair/group preference
- Filters:
  - gender
  - date/time
  - intent
- Connect button on each participant

### 6) Pairing + chat

- Connect creates/reuses private thread
- Chat thread supports:
  - messages
  - status toggle: Active / Full / On Site / Closed
  - switch private <-> group
  - max participant cap controls
- Floating chat button shown on main tab screens
- Conversation list sorted by recent activity

### 7) Real-time availability (mock map screen)

- Mock location enable toggle
- Nearby cards with status:
  - Going now
  - On site
  - Starting in 1 hour
- Direct connect from availability card

### 8) Reviews + feedback

- Post-visit review screen:
  - destination stars + comment
  - companion stars + comment
- Destination reviews appear in POI card/detail context
- Companion reviews surface on profile

### 9) Profile

- Profile photo
- interests
- languages
- personality
- review rating
- upcoming visits
- past visits
- sign out
- delete account

## Project structure

```text
.
├── App.tsx
├── src
│   ├── components
│   │   ├── ChatFloatingButton.tsx
│   │   ├── ParticipantCard.tsx
│   │   ├── PoiCard.tsx
│   │   ├── PrimaryButton.tsx
│   │   ├── SocialButton.tsx
│   │   ├── StarRating.tsx
│   │   └── TagChip.tsx
│   ├── data
│   │   └── mockData.ts
│   ├── navigation
│   │   ├── AppNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── MainTabsNavigator.tsx
│   │   └── types.ts
│   ├── screens
│   │   ├── ChatThreadScreen.tsx
│   │   ├── ConversationsScreen.tsx
│   │   ├── ExploreScreen.tsx
│   │   ├── JoinVisitScreen.tsx
│   │   ├── MapScreen.tsx
│   │   ├── ParticipantListScreen.tsx
│   │   ├── PoiDetailScreen.tsx
│   │   ├── ProfileScreen.tsx
│   │   ├── ReviewScreen.tsx
│   │   ├── SignInScreen.tsx
│   │   └── SignupScreen.tsx
│   ├── state
│   │   └── AppContext.tsx
│   ├── theme
│   │   └── index.ts
│   ├── types
│   │   └── models.ts
│   └── utils
│       ├── date.ts
│       ├── id.ts
│       └── ratings.ts
├── package.json
└── tsconfig.json
```

## Run locally

```bash
npm install
npm run start
```

Then press:

- `a` for Android emulator
- `i` for iOS simulator (macOS only)
- `w` for web

You can also run directly:

```bash
npm run android
npm run ios
npm run web
```

## Demo account

- Email: `alex@trippair.app`
- Password: `demo1234`

These values are prefilled on the Sign In screen for quick prototype exploration.

## Prototype scope (non-goals)

- No real auth backend
- No payments
- No sockets / live server events
- No push notifications
- No production database

Everything is mock/local and designed for UX flow validation.
