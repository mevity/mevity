
'use client';

import { useActivity, type Activity as ActivityItem, type ActivityType } from '@/contexts/ActivityContext';
import { cn } from '@/lib/utils';
import { Bell, ChevronRight, X } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Button } from '../ui/button';
import { SideSheet, SideSheetContent, SideSheetHeader, SideSheetTitle, SideSheetClose } from '../ui/side-sheet';

const filterButtons: { label: string; type: ActivityType | 'all' }[] = [
  { label: 'All', type: 'all' },
  { label: 'Likes', type: 'like' },
  { label: 'Comments', type: 'comment' },
  { label: 'Mentions', type: 'mention' },
  { label: 'Followers', type: 'follow' },
];

function ActivityRow({ activity }: { activity: ActivityItem }) {
  const isSystem = activity.type === 'system';
  const profileLink = activity.user ? (activity.user.role === 'practitioner' ? `/p/${activity.user.username}` : `/user/${activity.user.username}`) : '#';

  return (
    <Link href={profileLink} className={cn("flex items-center gap-4 py-3 px-4 hover:bg-muted/50 rounded-lg", !activity.read && 'font-semibold')}>
      <div className="relative">
        <Avatar className="h-12 w-12">
            <AvatarImage src={activity.user?.avatarUrl} alt={activity.user?.name || 'System Notification'} title={activity.user?.name || 'System Notification'} />
            <AvatarFallback>
                {isSystem ? <Bell /> : activity.user?.name.charAt(0)}
            </AvatarFallback>
        </Avatar>
        {!activity.read && <div className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-background"></div>}
      </div>
      <div className="flex-1">
        <p className="text-sm">
          <span className="font-bold">{isSystem ? 'System Notification' : activity.user?.name}</span>
          <span className="text-muted-foreground ml-1">{activity.content}</span>
        </p>
        <p className="text-xs text-muted-foreground">{new Date(activity.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric'})}</p>
      </div>
       {activity.type === 'follow' ? (
           <Button>Follow back</Button>
       ) : (
           <ChevronRight className="h-5 w-5 text-muted-foreground" />
       )}
    </Link>
  )
}

type ActivityPanelProps = {
  isPanelOpen: boolean;
  closePanel: () => void;
};


export default function ActivityPanel({ isPanelOpen, closePanel }: ActivityPanelProps) {
  const { activities } = useActivity();
  const [activeFilter, setActiveFilter] = useState<ActivityType | 'all'>('all');

  const filteredActivities = useMemo(() => {
    return activities.filter(activity => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'mention') return activity.type === 'mention';
      return activity.type === activeFilter;
    });
  }, [activities, activeFilter]);
  

  return (
    <SideSheet open={isPanelOpen} onOpenChange={(open) => !open && closePanel()}>
        <SideSheetContent side="left">
            <SideSheetHeader>
                <SideSheetTitle>Notifications</SideSheetTitle>
                 <SideSheetClose className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-secondary">
                    <X className="h-4 w-4" />
                    <span className="sr-only">Close</span>
                </SideSheetClose>
            </SideSheetHeader>
             <div className="p-4 border-b">
                <div className="flex flex-wrap gap-2">
                    {filterButtons.map(({label, type}) => (
                        <Button 
                            key={type}
                            variant={activeFilter === type ? 'default' : 'secondary'}
                            onClick={() => setActiveFilter(type)}
                            className="rounded-full"
                            size="sm"
                        >
                            {label}
                        </Button>
                    ))}
                </div>
            </div>
            <main className="p-4 flex-1 overflow-y-auto">
                <h2 className="text-sm font-semibold text-muted-foreground mb-2">Previous</h2>
                <div className="space-y-1">
                    {filteredActivities.map(activity => (
                        <ActivityRow key={activity.id} activity={activity} />
                    ))}
                </div>
            </main>
        </SideSheetContent>
    </SideSheet>
  )
}
