
'use client';

import { useState } from 'react';
import { useActivity, type Activity as ActivityItem } from '@/contexts/ActivityContext';
import { Button } from '@/components/ui/button';
import { X, ChevronRight, Briefcase } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type FilterType = 'all' | 'like' | 'comment' | 'mention' | 'follow';

const filterButtons: { label: string; type: FilterType }[] = [
  { label: 'All activity', type: 'all' },
  { label: 'Likes', type: 'like' },
  { label: 'Comments', type: 'comment' },
  { label: 'Mentions and tags', type: 'mention' },
  { label: 'Followers', type: 'follow' },
];

function ActivityRow({ activity }: { activity: ActivityItem }) {
  const isSystem = activity.type === 'system';
  const profileLink = activity.user ? `/user/${activity.user.username}` : '#';

  return (
    <Link href={profileLink} className={cn("flex items-center gap-4 py-3 px-4 hover:bg-muted/50 rounded-lg", !activity.read && 'font-semibold')}>
      <div className="relative">
        <Avatar className="h-12 w-12">
            <AvatarImage src={activity.user?.avatarUrl} alt={activity.user?.name || 'System Notification'} title={activity.user?.name || 'System Notification'} />
            <AvatarFallback>
                {isSystem ? <Briefcase /> : activity.user?.name.charAt(0)}
            </AvatarFallback>
        </Avatar>
        {!activity.read && <div className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-background"></div>}
      </div>
      <div className="flex-1">
        <p className="text-sm">
          <span className="font-bold">{isSystem ? 'System Notifications' : activity.user?.name}</span>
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

export default function ActivityPage() {
  const { activities } = useActivity();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  
  const filteredActivities = activities.filter(activity => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'mention') return activity.type === 'mention'; // Assuming 'mention' covers tags as well
      return activity.type === activeFilter;
  });

  // Grouping logic (e.g., 'Previous') can be added here if needed
  const previousActivities = filteredActivities;


  return (
    <div className="container mx-auto p-0 md:p-8 lg:p-10 max-w-2xl">
        <div className="bg-background">
            <header className="flex items-center justify-between p-4 border-b">
                <h1 className="text-2xl font-bold font-headline">Notifications</h1>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <X className="h-5 w-5" />
                </Button>
            </header>
            <div className="p-4 border-b">
                <div className="flex flex-wrap gap-2">
                    {filterButtons.map(({label, type}) => (
                        <Button 
                            key={type}
                            variant={activeFilter === type ? 'default' : 'secondary'}
                            onClick={() => setActiveFilter(type)}
                            className="rounded-full"
                        >
                            {label}
                        </Button>
                    ))}
                </div>
            </div>
            <main className="p-4">
                 <h2 className="text-sm font-semibold text-muted-foreground mb-2">Previous</h2>
                <div className="space-y-1">
                    {previousActivities.map(activity => (
                        <ActivityRow key={activity.id} activity={activity} />
                    ))}
                </div>
            </main>
        </div>
    </div>
  );
}
