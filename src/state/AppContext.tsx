import React, { createContext, ReactNode, useContext, useMemo, useState } from 'react';

import {
  demoCredentials,
  initialChats,
  initialNearbyAvailability,
  initialPois,
  initialReviews,
  initialUsers,
  initialVisitRegistrations,
} from '../data/mockData';
import {
  ChatThread,
  JoinVisitPayload,
  NearbyAvailability,
  Poi,
  Review,
  SignupPayload,
  User,
  VisitRegistration,
} from '../types/models';
import { nowIso } from '../utils/date';
import { createId } from '../utils/id';

type ActionResult = {
  success: boolean;
  message?: string;
};

interface AppContextValue {
  users: User[];
  pois: Poi[];
  visitRegistrations: VisitRegistration[];
  chats: ChatThread[];
  reviews: Review[];
  nearbyAvailability: NearbyAvailability[];
  currentUser: User | null;
  isAuthenticated: boolean;
  demoSignIn: typeof demoCredentials;
  signIn: (email: string, password: string) => ActionResult;
  completeSignup: (payload: SignupPayload) => ActionResult;
  signOut: () => void;
  deleteAccount: () => void;
  joinVisit: (payload: JoinVisitPayload) => VisitRegistration | null;
  connectWithParticipant: (
    targetUserId: string,
    context?: {
      poiId?: string;
      date?: string;
      time?: string;
      title?: string;
    }
  ) => string | null;
  sendMessage: (chatId: string, text: string) => void;
  updateChatSettings: (
    chatId: string,
    updates: Partial<Pick<ChatThread, 'status' | 'isGroup' | 'maxParticipants'>>
  ) => void;
  addDestinationReview: (poiId: string, rating: number, comment: string) => void;
  addCompanionReview: (userId: string, rating: number, comment: string) => void;
  markVisitReviewed: (registrationId: string) => void;
  getUserById: (id: string) => User | undefined;
  getPoiById: (id: string) => Poi | undefined;
  getConversationTitle: (chat: ChatThread) => string;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [pois] = useState<Poi[]>(initialPois);
  const [visitRegistrations, setVisitRegistrations] =
    useState<VisitRegistration[]>(initialVisitRegistrations);
  const [chats, setChats] = useState<ChatThread[]>(initialChats);
  const [reviews, setReviews] = useState<Review[]>(initialReviews);
  const [nearbyAvailability, setNearbyAvailability] =
    useState<NearbyAvailability[]>(initialNearbyAvailability);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  const currentUser = useMemo(
    () => users.find((user) => user.id === currentUserId) ?? null,
    [currentUserId, users]
  );

  const signIn = (email: string, password: string): ActionResult => {
    const normalizedEmail = email.trim().toLowerCase();
    const user = users.find(
      (candidate) => candidate.email.toLowerCase() === normalizedEmail && candidate.password === password
    );

    if (!user) {
      return {
        success: false,
        message: 'Invalid email or password. Try the demo account to explore the prototype.',
      };
    }

    setCurrentUserId(user.id);
    return { success: true };
  };

  const completeSignup = (payload: SignupPayload): ActionResult => {
    const normalizedEmail = payload.email.trim().toLowerCase();
    const existingEmail = users.some((user) => user.email.toLowerCase() === normalizedEmail);
    if (existingEmail) {
      return { success: false, message: 'That email is already registered in this prototype.' };
    }

    const newUser: User = {
      ...payload,
      id: createId('user'),
      email: normalizedEmail,
      password: payload.password.trim(),
      languages: payload.languages.filter(Boolean),
      interests: payload.interests.filter(Boolean),
    };

    setUsers((previous) => [newUser, ...previous]);
    setCurrentUserId(newUser.id);
    return { success: true };
  };

  const signOut = () => {
    setCurrentUserId(null);
  };

  const deleteAccount = () => {
    if (!currentUserId) {
      return;
    }

    setUsers((previous) => previous.filter((user) => user.id !== currentUserId));
    setVisitRegistrations((previous) =>
      previous.filter((registration) => registration.userId !== currentUserId)
    );
    setChats((previous) =>
      previous.filter((chat) => !chat.participantIds.includes(currentUserId))
    );
    setReviews((previous) =>
      previous.filter(
        (review) =>
          review.authorUserId !== currentUserId &&
          review.targetUserId !== currentUserId
      )
    );
    setNearbyAvailability((previous) =>
      previous.filter((availability) => availability.hostUserId !== currentUserId)
    );
    setCurrentUserId(null);
  };

  const joinVisit = (payload: JoinVisitPayload): VisitRegistration | null => {
    if (!currentUserId) {
      return null;
    }

    const existing = visitRegistrations.find(
      (registration) =>
        registration.userId === currentUserId &&
        registration.poiId === payload.poiId &&
        registration.date === payload.date &&
        registration.time === payload.time
    );

    if (existing) {
      return existing;
    }

    const registration: VisitRegistration = {
      id: createId('visit'),
      userId: currentUserId,
      createdAt: nowIso(),
      isReviewed: false,
      ...payload,
    };

    setVisitRegistrations((previous) => [registration, ...previous]);
    return registration;
  };

  const connectWithParticipant = (
    targetUserId: string,
    context?: {
      poiId?: string;
      date?: string;
      time?: string;
      title?: string;
    }
  ): string | null => {
    if (!currentUserId || currentUserId === targetUserId) {
      return null;
    }

    const existingThread = chats.find((chat) => {
      const hasCurrentUser = chat.participantIds.includes(currentUserId);
      const hasTargetUser = chat.participantIds.includes(targetUserId);
      return hasCurrentUser && hasTargetUser && chat.participantIds.length === 2 && !chat.isGroup;
    });

    if (existingThread) {
      return existingThread.id;
    }

    const newChatId = createId('chat');
    const introMessage = `${currentUser?.name ?? 'Traveler'} connected with you on TripPair.`;
    const newThread: ChatThread = {
      id: newChatId,
      participantIds: [currentUserId, targetUserId],
      isGroup: false,
      maxParticipants: 2,
      status: 'Active',
      poiId: context?.poiId,
      date: context?.date,
      time: context?.time,
      title: context?.title,
      updatedAt: nowIso(),
      messages: [
        {
          id: createId('msg'),
          senderId: currentUserId,
          text: introMessage,
          createdAt: nowIso(),
        },
      ],
    };

    setChats((previous) => [newThread, ...previous]);
    return newChatId;
  };

  const sendMessage = (chatId: string, text: string) => {
    const value = text.trim();
    if (!value || !currentUserId) {
      return;
    }

    setChats((previous) =>
      previous.map((chat) => {
        if (chat.id !== chatId) {
          return chat;
        }

        return {
          ...chat,
          updatedAt: nowIso(),
          messages: [
            ...chat.messages,
            {
              id: createId('msg'),
              senderId: currentUserId,
              text: value,
              createdAt: nowIso(),
            },
          ],
        };
      })
    );
  };

  const updateChatSettings = (
    chatId: string,
    updates: Partial<Pick<ChatThread, 'status' | 'isGroup' | 'maxParticipants'>>
  ) => {
    setChats((previous) =>
      previous.map((chat) => {
        if (chat.id !== chatId) {
          return chat;
        }

        const nextIsGroup = updates.isGroup ?? chat.isGroup;
        const nextMaxParticipants = nextIsGroup
          ? Math.max(2, updates.maxParticipants ?? chat.maxParticipants)
          : 2;

        return {
          ...chat,
          ...updates,
          isGroup: nextIsGroup,
          maxParticipants: nextMaxParticipants,
          updatedAt: nowIso(),
        };
      })
    );
  };

  const addDestinationReview = (poiId: string, rating: number, comment: string) => {
    if (!currentUserId) {
      return;
    }

    const review: Review = {
      id: createId('review'),
      type: 'destination',
      targetPoiId: poiId,
      authorUserId: currentUserId,
      rating,
      comment: comment.trim(),
      createdAt: nowIso(),
    };
    setReviews((previous) => [review, ...previous]);
  };

  const addCompanionReview = (userId: string, rating: number, comment: string) => {
    if (!currentUserId || currentUserId === userId) {
      return;
    }

    const review: Review = {
      id: createId('review'),
      type: 'companion',
      targetUserId: userId,
      authorUserId: currentUserId,
      rating,
      comment: comment.trim(),
      createdAt: nowIso(),
    };
    setReviews((previous) => [review, ...previous]);
  };

  const markVisitReviewed = (registrationId: string) => {
    setVisitRegistrations((previous) =>
      previous.map((registration) =>
        registration.id === registrationId ? { ...registration, isReviewed: true } : registration
      )
    );
  };

  const getUserById = (id: string): User | undefined => users.find((user) => user.id === id);

  const getPoiById = (id: string): Poi | undefined => pois.find((poi) => poi.id === id);

  const getConversationTitle = (chat: ChatThread): string => {
    if (chat.title) {
      return chat.title;
    }

    if (!currentUserId) {
      return 'Conversation';
    }

    const otherUsers = chat.participantIds
      .filter((id) => id !== currentUserId)
      .map((id) => getUserById(id)?.name)
      .filter((name): name is string => Boolean(name));

    if (otherUsers.length === 0) {
      return 'Conversation';
    }

    return otherUsers.join(', ');
  };

  const value: AppContextValue = {
    users,
    pois,
    visitRegistrations,
    chats,
    reviews,
    nearbyAvailability,
    currentUser,
    isAuthenticated: Boolean(currentUserId),
    demoSignIn: demoCredentials,
    signIn,
    completeSignup,
    signOut,
    deleteAccount,
    joinVisit,
    connectWithParticipant,
    sendMessage,
    updateChatSettings,
    addDestinationReview,
    addCompanionReview,
    markVisitReviewed,
    getUserById,
    getPoiById,
    getConversationTitle,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = (): AppContextValue => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider.');
  }
  return context;
};
