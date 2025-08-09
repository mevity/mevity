
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Search } from 'lucide-react';
import type { Conversation } from '@/contexts/MessageContext';
import Link from 'next/link';


type ConversationListProps = {
  conversations: Conversation[];
  onSelectConversation: (conversation: Conversation) => void;
  selectedConversationId?: string | null;
};

export default function ConversationList({ conversations, onSelectConversation, selectedConversationId }: ConversationListProps) {
  const getProfileHref = (convo: Conversation) => {
    return convo.role === 'practitioner' ? `/p/${convo.username}` : `/user/${convo.username}`;
  };
  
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
          {conversations.map((convo) => (
            <div
              key={convo.id}
              onClick={() => onSelectConversation(convo)}
              className={cn(
                'flex items-start gap-4 p-4 cursor-pointer hover:bg-muted/50 border-t',
                 convo.id === selectedConversationId ? 'bg-muted/80' : 
                 (convo.unreadCount > 0 ? 'bg-muted/20' : '')
              )}
            >
              <Link href={getProfileHref(convo)} onClick={(e) => e.stopPropagation()}>
                <Avatar className="h-12 w-12 flex-shrink-0">
                  <AvatarImage src={convo.avatarUrl} alt={convo.name} />
                  <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Link>
              <div className="grid grid-cols-[1fr_auto] grid-rows-2 w-full flex-1 gap-x-2">
                <Link href={getProfileHref(convo)} onClick={(e) => e.stopPropagation()} className="hover:underline col-start-1">
                  <p className={cn(
                      "font-semibold truncate", 
                      convo.unreadCount > 0 && "font-bold text-foreground"
                  )}>
                    {convo.name}
                  </p>
                </Link>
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
