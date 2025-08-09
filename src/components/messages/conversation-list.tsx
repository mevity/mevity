
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';
import type { Conversation } from '@/app/messages/page';

const conversations: Conversation[] = [
  {
    id: '1',
    name: 'Dr. Evelyn Reed',
    avatarUrl: 'https://placehold.co/100x100.png',
    lastMessage: 'Sounds great, thank you!',
    date: 'Aug 7',
    unreadCount: 0,
  },
  {
    id: '2',
    name: 'Samir Joshi',
    avatarUrl: 'https://placehold.co/100x100.png',
    lastMessage: 'Yes, the session is still on for tomorrow.',
    date: 'Jul 31',
    unreadCount: 2,
  },
    {
    id: '3',
    name: 'Jane Doe',
    avatarUrl: 'https://placehold.co/100x100.png',
    lastMessage: 'Haha, that\'s hilarious!',
    date: 'Jul 28',
    unreadCount: 0,
  },
];

type ConversationListProps = {
  onSelectConversation: (conversation: Conversation) => void;
};

export default function ConversationList({ onSelectConversation }: ConversationListProps) {
  return (
    <Card className="h-full flex flex-col border-none rounded-none">
      <div className="p-4 border-b flex items-center h-[73px]">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search messages" className="pl-10" />
        </div>
      </div>
      <ScrollArea className="flex-1">
        <CardContent className="p-0">
          {conversations.map((convo, index) => (
            <div
              key={convo.id}
              onClick={() => onSelectConversation(convo)}
              className={cn(
                'flex items-start gap-4 p-4 cursor-pointer hover:bg-muted/50',
                index !== 0 && 'border-t',
                convo.unreadCount > 0 && 'bg-muted/20'
              )}
            >
              <Avatar className="h-12 w-12 flex-shrink-0">
                <AvatarImage src={convo.avatarUrl} alt={convo.name} />
                <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="grid grid-cols-[1fr_auto] grid-rows-2 w-full flex-1 gap-x-2">
                <p className={cn(
                    "font-semibold truncate col-start-1", 
                    convo.unreadCount > 0 && "font-bold text-foreground"
                )}>
                  {convo.name}
                </p>
                <p className="text-xs text-muted-foreground text-right col-start-2 row-start-1">
                  {convo.date}
                </p>
                <p className={cn(
                    "text-sm text-muted-foreground truncate col-start-1 row-start-2",
                    convo.unreadCount > 0 && "text-foreground"
                )}>
                  {convo.lastMessage}
                </p>
                {convo.unreadCount > 0 && (
                  <span className="bg-primary text-primary-foreground text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center col-start-2 row-start-2 justify-self-end">
                    {convo.unreadCount}
                  </span>
                )}
              </div>
            </div>
          ))}
        </CardContent>
      </ScrollArea>
    </Card>
  );
}
