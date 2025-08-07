'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type GroupContextType = {
  joinedGroups: string[];
  toggleJoin: (groupId: string) => void;
  isMember: (groupId: string) => boolean;
};

const GroupContext = createContext<GroupContextType | undefined>(undefined);

export function GroupProvider({ children }: { children: ReactNode }) {
  const [joinedGroups, setJoinedGroups] = useState<string[]>([]);

  const toggleJoin = (groupId: string) => {
    setJoinedGroups((prev) =>
      prev.includes(groupId)
        ? prev.filter((id) => id !== groupId)
        : [...prev, groupId]
    );
  };

  const isMember = (groupId: string) => {
    return joinedGroups.includes(groupId);
  };

  return (
    <GroupContext.Provider value={{ joinedGroups, toggleJoin, isMember }}>
      {children}
    </GroupContext.Provider>
  );
}

export function useGroup() {
  const context = useContext(GroupContext);
  if (context === undefined) {
    throw new Error('useGroup must be used within a GroupProvider');
  }
  return context;
}
