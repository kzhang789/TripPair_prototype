import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';
import { formatReadableDateTime } from '../utils/date';

type Props = NativeStackScreenProps<AppStackParamList, 'Conversations'>;

export const ConversationsScreen = ({ navigation }: Props) => {
  const { chats, getConversationTitle, getPoiById } = useAppContext();

  const sortedChats = useMemo(
    () =>
      [...chats].sort(
        (first, second) =>
          new Date(second.updatedAt).getTime() - new Date(first.updatedAt).getTime()
      ),
    [chats]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Recent conversations</Text>
        <Text style={styles.subtitle}>
          Threads are sorted by most recent activity. Private chats can be upgraded to groups.
        </Text>

        {sortedChats.length === 0 ? (
          <View style={styles.emptyCard}>
            <Text style={styles.emptyText}>
              No conversations yet. Connect with participants from destination slots to start chatting.
            </Text>
          </View>
        ) : (
          sortedChats.map((chat) => {
            const lastMessage = chat.messages[chat.messages.length - 1];
            const poiName = chat.poiId ? getPoiById(chat.poiId)?.name : undefined;
            return (
              <Pressable
                key={chat.id}
                onPress={() => navigation.navigate('ChatThread', { chatId: chat.id })}
                style={({ pressed }) => [styles.card, pressed ? styles.pressed : undefined]}
              >
                <View style={styles.cardHeader}>
                  <Text style={styles.cardTitle}>{getConversationTitle(chat)}</Text>
                  <View style={styles.statusBadge}>
                    <Text style={styles.statusText}>{chat.status}</Text>
                  </View>
                </View>

                {poiName ? (
                  <Text style={styles.meta}>
                    {poiName}
                    {chat.date && chat.time ? ` · ${formatReadableDateTime(chat.date, chat.time)}` : ''}
                  </Text>
                ) : null}

                <Text style={styles.preview} numberOfLines={2}>
                  {lastMessage?.text ?? 'No messages yet.'}
                </Text>

                <Text style={styles.meta}>
                  {chat.isGroup ? 'Open group' : 'Private thread'} · cap {chat.maxParticipants}
                </Text>
              </Pressable>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.mutedText,
    fontSize: 13,
    lineHeight: 20,
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.md,
    gap: spacing.xs,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.sm,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
  },
  statusBadge: {
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
  },
  statusText: {
    color: colors.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  preview: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 19,
  },
  meta: {
    color: colors.mutedText,
    fontSize: 12,
  },
  emptyCard: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.lg,
  },
  emptyText: {
    color: colors.mutedText,
    fontSize: 14,
    lineHeight: 21,
  },
  pressed: {
    opacity: 0.86,
  },
});
