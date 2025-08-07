
'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type FriendRequestStatus = 'pending' | 'accepted' | 'declined' | 'none';

type FriendContextType = {
  friends: string[];
  getFriendStatus: (userId: string) => FriendRequestStatus;
  addFriend: (userId: string) => void;
  acceptFriend: (userId: string) => void;
  declineFriend: (userId: string) => void;
  removeFriend: (userId: string) => void;
};

const FriendContext = createContext<FriendContextType | undefined>(undefined);

export function FriendProvider({ children }: { children: ReactNode }) {
  const [friendStatuses, setFriendStatuses] = useState<Record<string, FriendRequestStatus>>({});
  const [friends, setFriends] = useState<string[]>([]);

  const getFriendStatus = (userId: string): FriendRequestStatus => {
    if (friends.includes(userId)) return 'accepted';
    return friendStatuses[userId] || 'none';
  };

  const addFriend = (userId: string) => {
    setFriendStatuses((prev) => ({ ...prev, [userId]: 'pending' }));
  };

  const acceptFriend = (userId: string) => {
    setFriendStatuses((prev) => ({ ...prev, [userId]: 'accepted' }));
    if (!friends.includes(userId)) {
      setFriends(prev => [...prev, userId]);
    }
  };
  
  const declineFriend = (userId: string) => {
     setFriendStatuses((prev) => ({ ...prev, [userId]: 'declined' }));
  };

  const removeFriend = (userId: string) => {
    setFriendStatuses((prev) => ({ ...prev, [userId]: 'none' }));
    setFriends(prev => prev.filter(id => id !== userId));
  };


  return (
    <FriendContext.Provider value={{ friends, getFriendStatus, addFriend, acceptFriend, declineFriend, removeFriend }}>
      {children}
    </FriendContext.Provider>
  );
}

export function useFriend() {
  const context = useContext(FriendContext);
  if (context === undefined) {
    throw new Error('useFriend must be used within a FriendProvider');
  }
  return context;
}
