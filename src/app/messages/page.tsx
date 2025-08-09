
'use client';

import { useState } from 'react';
import ConversationList from '@/components/messages/conversation-list';
import ChatWindow from '@/components/messages/chat-window';
import { Separator } from '@/components/ui/separator';

export type Conversation = {
  id: string;
  name: string;
  avatarUrl: string;
  lastMessage: string;
  date: string;
  unreadCount: number;
};

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  return (
    <div className="h-screen flex flex-col">
      <div className="flex-1 flex overflow-hidden">
        <div className="w-full md:w-1/3 lg:w-1/4 h-full flex flex-col">
          <ConversationList onSelectConversation={setSelectedConversation} />
        </div>
        <Separator orientation="vertical" />
        <ChatWindow conversation={selectedConversation} />
      </div>
    </div>
  );
}
