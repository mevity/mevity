
'use client';

import { createContext, useContext, useState, ReactNode, useCallback, useEffect, useMemo } from 'react';
import { users } from '@/lib/mock-data';

export type ActivityType = 'follow' | 'like' | 'comment' | 'mention' | 'system';

export type Activity = {
  id: string;
  type: ActivityType;
  user?: {
    id: string;
    name: string;
    username: string;
    avatarUrl: string;
  };
  content: string;
  date: string;
  read: boolean;
};

const initialActivities: Activity[] = [
    {
        id: '1',
        type: 'system',
        content: 'Your profile is currently being suggested to others.',
        date: '2024-08-24',
        read: false,
    },
    {
        id: '2',
        type: 'follow',
        user: users.find(u => u.username === 'johnwellness'),
        content: "started following you.",
        date: '2024-08-24',
        read: false,
    },
     {
        id: '3',
        type: 'like',
        user: users.find(u => u.username === 'samirjoshi'),
        content: "liked your post: 'Just published a new guide...'",
        date: '2024-08-23',
        read: false,
    },
    {
        id: '4',
        type: 'comment',
        user: users.find(u => u.username === 'janedoe'),
        content: "commented on your post: 'This is amazing, thank you!'",
        date: '2024-08-22',
        read: true,
    }
];


type ActivityContextType = {
  activities: Activity[];
  unreadCount: number;
  markAsRead: (activityId: string) => void;
  markAllAsRead: () => void;
};

const ActivityContext = createContext<ActivityContextType | undefined>(undefined);

export function ActivityProvider({ children }: { children: ReactNode }) {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const unreadCount = useMemo(() => {
    return activities.filter(a => !a.read).length;
  }, [activities]);

  const markAsRead = (activityId: string) => {
    setActivities(prev =>
      prev.map(act => (act.id === activityId ? { ...act, read: true } : act))
    );
  };
  
  const markAllAsRead = () => {
    setActivities(prev => prev.map(act => ({...act, read: true})));
  }

  return (
    <ActivityContext.Provider value={{ activities, unreadCount, markAsRead, markAllAsRead }}>
      {children}
    </ActivityContext.Provider>
  );
}

export function useActivity() {
  const context = useContext(ActivityContext);
  if (context === undefined) {
    throw new Error('useActivity must be used within an ActivityProvider');
  }
  return context;
}
