
'use client';

import { useState } from 'react';
import ConversationList from '@/components/messages/conversation-list';
import ChatWindow from '@/components/messages/chat-window';
import { Separator } from '@/components/ui/separator';
import { useMessage, type Conversation } from '@/contexts/MessageContext';

export type Message = {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
};

export default function MessagesPage() {
  const { conversations, messages, handleSendMessage } = useMessage();
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(null);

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
