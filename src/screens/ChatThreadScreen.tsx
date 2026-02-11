import { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { PrimaryButton } from '../components/PrimaryButton';
import { TagChip } from '../components/TagChip';
import { AppStackParamList } from '../navigation/types';
import { useAppContext } from '../state/AppContext';
import { colors, radius, spacing } from '../theme';

type Props = NativeStackScreenProps<AppStackParamList, 'ChatThread'>;

const statusOptions = ['Active', 'Full', 'On Site', 'Closed'] as const;

export const ChatThreadScreen = ({ route }: Props) => {
  const { chatId } = route.params;
  const {
    chats,
    currentUser,
    getConversationTitle,
    getUserById,
    sendMessage,
    updateChatSettings,
  } = useAppContext();

  const [messageText, setMessageText] = useState('');
  const chat = chats.find((item) => item.id === chatId);

  const participantNames = useMemo(
    () =>
      (chat?.participantIds ?? [])
        .map((id) => getUserById(id)?.name)
        .filter((value): value is string => Boolean(value)),
    [chat?.participantIds, getUserById]
  );

  if (!chat) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.centered}>
          <Text style={styles.muted}>Conversation not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  const handleSend = () => {
    sendMessage(chat.id, messageText);
    setMessageText('');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.select({ ios: 'padding', android: undefined })}
      >
        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.infoCard}>
            <Text style={styles.title}>{getConversationTitle(chat)}</Text>
            <Text style={styles.participants}>{participantNames.join(' · ')}</Text>

            <Text style={styles.sectionLabel}>Status</Text>
            <View style={styles.wrap}>
              {statusOptions.map((statusOption) => (
                <TagChip
                  key={statusOption}
                  label={statusOption}
                  selected={chat.status === statusOption}
                  onPress={() =>
                    updateChatSettings(chat.id, {
                      status: statusOption,
                    })
                  }
                />
              ))}
            </View>

            <Text style={styles.sectionLabel}>Thread mode</Text>
            <PrimaryButton
              title={chat.isGroup ? 'Switch to Private' : 'Switch to Open Group'}
              variant="secondary"
              onPress={() =>
                updateChatSettings(chat.id, {
                  isGroup: !chat.isGroup,
                  maxParticipants: chat.isGroup ? 2 : Math.max(chat.maxParticipants, 4),
                })
              }
            />

            <View style={styles.capRow}>
              <Text style={styles.capLabel}>Max participant cap: {chat.maxParticipants}</Text>
              <View style={styles.capButtons}>
                <Pressable
                  style={({ pressed }) => [styles.capButton, pressed ? styles.pressed : undefined]}
                  onPress={() =>
                    updateChatSettings(chat.id, {
                      maxParticipants: Math.max(2, chat.maxParticipants - 1),
                    })
                  }
                >
                  <Text style={styles.capButtonLabel}>-</Text>
                </Pressable>
                <Pressable
                  style={({ pressed }) => [styles.capButton, pressed ? styles.pressed : undefined]}
                  onPress={() =>
                    updateChatSettings(chat.id, {
                      maxParticipants: Math.min(20, chat.maxParticipants + 1),
                    })
                  }
                >
                  <Text style={styles.capButtonLabel}>+</Text>
                </Pressable>
              </View>
            </View>
          </View>

          <View style={styles.messagesCard}>
            <Text style={styles.sectionTitle}>Messages</Text>
            <View style={styles.messageList}>
              {chat.messages.map((message) => {
                const isMe = message.senderId === currentUser?.id;
                const senderName = getUserById(message.senderId)?.name ?? 'Traveler';
                return (
                  <View
                    key={message.id}
                    style={[
                      styles.bubble,
                      isMe ? styles.meBubble : styles.otherBubble,
                      isMe ? styles.alignEnd : undefined,
                    ]}
                  >
                    <Text style={[styles.senderLabel, isMe ? styles.meSender : undefined]}>
                      {isMe ? 'You' : senderName}
                    </Text>
                    <Text style={[styles.messageText, isMe ? styles.meText : undefined]}>
                      {message.text}
                    </Text>
                  </View>
                );
              })}
            </View>

            <View style={styles.composer}>
              <TextInput
                value={messageText}
                onChangeText={setMessageText}
                placeholder="Write a message..."
                placeholderTextColor="#9CA3AF"
                style={styles.input}
              />
              <PrimaryButton title="Send" onPress={handleSend} disabled={!messageText.trim()} />
            </View>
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
  content: {
    padding: spacing.lg,
    gap: spacing.md,
    paddingBottom: 80,
  },
  infoCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
  title: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
  },
  participants: {
    color: colors.mutedText,
    fontSize: 13,
  },
  sectionLabel: {
    color: colors.text,
    fontWeight: '700',
    fontSize: 13,
    marginTop: spacing.xs,
  },
  wrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  capRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  capLabel: {
    color: colors.mutedText,
    fontSize: 13,
    fontWeight: '600',
  },
  capButtons: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  capButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surface,
  },
  capButtonLabel: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  messagesCard: {
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderColor: colors.border,
    borderWidth: 1,
    padding: spacing.md,
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  messageList: {
    gap: spacing.sm,
  },
  bubble: {
    maxWidth: '88%',
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  otherBubble: {
    backgroundColor: '#F3F4F6',
    alignSelf: 'flex-start',
  },
  meBubble: {
    backgroundColor: colors.primary,
  },
  alignEnd: {
    alignSelf: 'flex-end',
  },
  senderLabel: {
    fontSize: 11,
    color: colors.mutedText,
    marginBottom: 2,
    fontWeight: '700',
  },
  meSender: {
    color: '#DBEAFE',
  },
  messageText: {
    color: colors.text,
    fontSize: 14,
    lineHeight: 19,
  },
  meText: {
    color: '#FFFFFF',
  },
  composer: {
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: '#FCFCFD',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm + 1,
    fontSize: 14,
    color: colors.text,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  muted: {
    color: colors.mutedText,
  },
  pressed: {
    opacity: 0.75,
  },
});
