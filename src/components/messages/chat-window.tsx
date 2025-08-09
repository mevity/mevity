
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { SendHorizonal, Smile, Paperclip } from 'lucide-react';
import type { Conversation } from '@/app/messages/page';
import { Card } from '../ui/card';

type ChatWindowProps = {
  conversation: Conversation | null;
};

const messages = [
  { id: 1, sender: 'other', text: 'Hey, how are you?' },
  { id: 2, sender: 'me', text: 'I\'m good, thanks! How about you?' },
  { id: 3, sender: 'other', text: 'Doing well. I wanted to ask about the upcoming workshop.' },
];

export default function ChatWindow({ conversation }: ChatWindowProps) {
  if (!conversation) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted-foreground">
        <p>Select a conversation to start chatting</p>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full">
      <header className="p-4 border-b flex items-center gap-4 h-[73px]">
        <Avatar>
          <AvatarImage src={conversation.avatarUrl} alt={conversation.name} />
          <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <h2 className="text-lg font-semibold">{conversation.name}</h2>
      </header>

      <ScrollArea className="flex-1 p-4 bg-muted/20">
        <div className="space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={cn('flex', msg.sender === 'me' ? 'justify-end' : 'justify-start')}>
              <div
                className={cn(
                  'p-3 rounded-lg max-w-xs lg:max-w-md',
                  msg.sender === 'me' ? 'bg-primary text-primary-foreground' : 'bg-card'
                )}
              >
                <p>{msg.text}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <footer className="p-4 border-t">
        <div className="relative">
          <Input placeholder="Type a message..." className="pr-24" />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
            <Button variant="ghost" size="icon"><Smile className="h-5 w-5 text-muted-foreground" /></Button>
            <Button variant="ghost" size="icon"><Paperclip className="h-5 w-5 text-muted-foreground" /></Button>
            <Button size="icon"><SendHorizonal className="h-5 w-5" /></Button>
          </div>
        </div>
      </footer>
    </div>
  );
}
