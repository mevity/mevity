
'use client';

import { useState, useRef, useEffect } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { SendHorizonal, Smile, Paperclip } from 'lucide-react';
import type { Conversation, Message } from '@/contexts/MessageContext';
import { useMessage } from '@/contexts/MessageContext';
import Link from 'next/link';

type ChatWindowProps = {
  conversation: Conversation | null;
  messages: Message[];
  onSendMessage: (conversationId: string, messageText: string) => void;
};

export default function ChatWindow({ conversation, messages, onSendMessage }: ChatWindowProps) {
  const [newMessage, setNewMessage] = useState('');
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { markConversationAsRead } = useMessage();

  useEffect(() => {
    if (conversation) {
        markConversationAsRead(conversation.id);
    }
  }, [conversation, markConversationAsRead]);

  useEffect(() => {
    // Scroll to bottom when new messages are added or conversation changes
    if (scrollAreaRef.current) {
        const viewport = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
        if (viewport) {
            viewport.scrollTop = viewport.scrollHeight;
        }
    }
  }, [messages, conversation]);

  const handleSend = () => {
    if (newMessage.trim() && conversation) {
      onSendMessage(conversation.id, newMessage.trim());
      setNewMessage('');
    }
  };
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground bg-muted/20">
        <p>Select a conversation to start chatting</p>
      </div>
    );
  }

  const profileHref = conversation.role === 'practitioner' ? `/p/${conversation.username}` : `/user/${conversation.username}`;

  return (
    <div className="flex-1 flex flex-col h-full">
      <header className="p-4 border-b flex items-center gap-4 h-[73px]">
        <Link href={profileHref}>
            <Avatar>
            <AvatarImage src={conversation.avatarUrl} alt={conversation.name} />
            <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
            </Avatar>
        </Link>
        <Link href={profileHref} className="hover:underline">
            <h2 className="text-lg font-semibold">{conversation.name}</h2>
        </Link>
      </header>

      <ScrollArea className="flex-1 p-4 bg-muted/20" ref={scrollAreaRef}>
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={cn('flex items-start gap-3', msg.senderId === 'me' ? 'justify-end' : 'justify-start')}>
               {msg.senderId !== 'me' && (
                <Link href={profileHref}>
                    <Avatar className="h-8 w-8">
                        <AvatarImage src={conversation.avatarUrl} alt={conversation.name} />
                        <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                </Link>
              )}
              <div
                className={cn(
                  'p-3 rounded-lg max-w-xs lg:max-w-md',
                  msg.senderId === 'me' ? 'bg-primary text-primary-foreground' : 'bg-card'
                )}
              >
                <p>{msg.text}</p>
                 <p className={cn(
                    "text-[10px] mt-1",
                     msg.senderId === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground'
                 )}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <footer className="p-4 border-t">
        <div className="relative">
          <Input
            placeholder="Type a message..."
            className="pr-24"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyPress}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
            <Button variant="ghost" size="icon"><Smile className="h-5 w-5 text-muted-foreground" /></Button>
            <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5 text-muted-foreground" /></Button>
            <Button size="icon" onClick={handleSend} disabled={!newMessage.trim()}><SendHorizonal className="h-5 w-5" /></Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
