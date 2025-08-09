
'use client';

import { useState } from 'react';
import ConversationList from '@/components/messages/conversation-list';
import ChatWindow from '@/components/messages/chat-window';
import { Separator } from '@/components/ui/separator';
import { conversations as initialConversations, messages as initialMessages } from '@/lib/mock-data';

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
};

export default function MessagesPage() {
  const [conversations, setConversations] = useState(initialConversations);
  const [messages, setMessages] = useState<Record<string, Message[]>>(initialMessages);
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  const handleSendMessage = (conversationId: string, messageText: string) => {
    const newMessage: Message = {
      id: `msg-${Date.now()}`,
      senderId: 'me', // Assuming the current user is always the sender for new messages
      text: messageText,
      timestamp: new Date().toISOString(),
    };

    // Update messages for the current conversation
    setMessages(prevMessages => ({
      ...prevMessages,
      [conversationId]: [...(prevMessages[conversationId] || []), newMessage],
    }));

    // Update the last message in the conversation list
    setConversations(prevConvos =>
      prevConvos.map(convo =>
        convo.id === conversationId
          ? { ...convo, lastMessage: messageText, date: 'Just now' }
          : convo
      )
    );
  };

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 flex overflow-hidden">
        <div className="w-full md:w-1/3 lg:w-1/4 h-full flex flex-col">
          <ConversationList
            conversations={conversations}
            onSelectConversation={setSelectedConversation}
            selectedConversationId={selectedConversation?.id}
          />
        </div>
        <Separator orientation="vertical" />
        <ChatWindow
          conversation={selectedConversation}
          messages={selectedConversation ? messages[selectedConversation.id] || [] : []}
          onSendMessage={handleSendMessage}
        />
      </div>
    </div>
  );
}
