
'use client';

import { createContext, useContext, useState, ReactNode, useEffect, useCallback } from 'react';
import { conversations as initialConversations, messages as initialMessages } from '@/lib/mock-data';
import type { UserRole } from '@/lib/mock-data';

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
};

export type Conversation = {
  id: string;
  name: string;
  avatarUrl: string;
  lastMessage: string;
  date: string;
  unreadCount: number;
  username: string;
  role: UserRole;
};

type MessageContextType = {
  conversations: Conversation[];
  messages: Record<string, Message[]>;
  totalUnreadCount: number;
  handleSendMessage: (conversationId: string, messageText: string) => void;
  markConversationAsRead: (conversationId: string) => void;
};

const MessageContext = createContext<MessageContextType | undefined>(undefined);

export function MessageProvider({ children }: { children: ReactNode }) {
  const [conversations, setConversations] = useState(initialConversations);
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [totalUnreadCount, setTotalUnreadCount] = useState(0);

  const calculateUnreadCount = useCallback(() => {
    return conversations.reduce((acc, convo) => acc + convo.unreadCount, 0);
  }, [conversations]);

  useEffect(() => {
    setTotalUnreadCount(calculateUnreadCount());
  }, [conversations, calculateUnreadCount]);

  const handleSendMessage = (conversationId: string, messageText: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: 'me',
      text: messageText,
      timestamp: new Date().toISOString(),
    };

    setMessages(prevMessages => ({
      ...prevMessages,
      [conversationId]: [...(prevMessages[conversationId] || []), newMessage],
    }));

    setConversations(prevConvos =>
      prevConvos.map(convo =>
        convo.id === conversationId
          ? { ...convo, lastMessage: messageText, date: 'Just now' }
          : convo
      )
    );
  };
  
  const markConversationAsRead = (conversationId: string) => {
    setConversations(prevConvos =>
      prevConvos.map(convo =>
        convo.id === conversationId ? { ...convo, unreadCount: 0 } : convo
      )
    );
  };

  return (
    <MessageContext.Provider value={{ conversations, messages, totalUnreadCount, handleSendMessage, markConversationAsRead }}>
      {children}
    </MessageContext.Provider>
  );
}

export function useMessage() {
  const context = useContext(MessageContext);
  if (context === undefined) {
    throw new Error('useMessage must be used within a MessageProvider');
  }
  return context;
}
