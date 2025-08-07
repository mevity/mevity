'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type FollowContextType = {
  followedPractitioners: string[];
  toggleFollow: (practitionerId: string) => void;
  isFollowing: (practitionerId: string) => boolean;
};

const FollowContext = createContext<FollowContextType | undefined>(undefined);

export function FollowProvider({ children }: { children: ReactNode }) {
  const [followedPractitioners, setFollowedPractitioners] = useState<string[]>([]);

  const toggleFollow = (practitionerId: string) => {
    setFollowedPractitioners((prev) =>
      prev.includes(practitionerId)
        ? prev.filter((id) => id !== practitionerId)
        : [...prev, practitionerId]
    );
  };

  const isFollowing = (practitionerId: string) => {
    return followedPractitioners.includes(practitionerId);
  }

  return (
    <FollowContext.Provider value={{ followedPractitioners, toggleFollow, isFollowing }}>
      {children}
    </FollowContext.Provider>
  );
}

export function useFollow() {
  const context = useContext(FollowContext);
  if (context === undefined) {
    throw new Error('useFollow must be used within a FollowProvider');
  }
  return context;
}
