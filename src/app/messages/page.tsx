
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
  lastMessageTime: string;
  unreadCount: number;
};

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

  return (
    <div className="h-screen flex flex-col">
       <header className="p-4 border-b">
        <h1 className="text-2xl font-bold font-headline">Messages</h1>
      </header>
      <div className="flex-1 flex overflow-hidden">
        <ConversationList onSelectConversation={setSelectedConversation} />
        <Separator orientation="vertical" />
        <ChatWindow conversation={selectedConversation} />
      </div>
    </div>
  );
}
