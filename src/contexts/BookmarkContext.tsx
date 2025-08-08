
'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

type BookmarkContextType = {
  bookmarkedPosts: string[];
  toggleBookmark: (postId: string) => void;
  isBookmarked: (postId: string) => boolean;
};

const BookmarkContext = createContext<BookmarkContextType | undefined>(undefined);

export function BookmarkProvider({ children }: { children: ReactNode }) {
  const [bookmarkedPosts, setBookmarkedPosts] = useState<string[]>([]);

  const toggleBookmark = (postId: string) => {
    setBookmarkedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const isBookmarked = (postId: string) => {
    return bookmarkedPosts.includes(postId);
  };

  return (
    <BookmarkContext.Provider value={{ bookmarkedPosts, toggleBookmark, isBookmarked }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmark() {
  const context = useContext(BookmarkContext);
  if (context === undefined) {
    throw new Error('useBookmark must be used within a BookmarkProvider');
  }
  return context;
}
