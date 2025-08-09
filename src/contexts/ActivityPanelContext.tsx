
'use client';

import { createContext, useContext, useState, ReactNode, useCallback } from 'react';

type ActivityPanelContextType = {
  isPanelOpen: boolean;
  openPanel: () => void;
  closePanel: () => void;
  togglePanel: () => void;
};

const ActivityPanelContext = createContext<ActivityPanelContextType | undefined>(undefined);

export function ActivityPanelProvider({ children }: { children: ReactNode }) {
  const [isPanelOpen, setIsPanelOpen] = useState(false);

  const openPanel = useCallback(() => setIsPanelOpen(true), []);
  const closePanel = useCallback(() => setIsPanelOpen(false), []);
  const togglePanel = useCallback(() => setIsPanelOpen(prev => !prev), []);

  return (
    <ActivityPanelContext.Provider value={{ isPanelOpen, openPanel, closePanel, togglePanel }}>
      {children}
    </ActivityPanelContext.Provider>
  );
}

export function useActivityPanel() {
  const context = useContext(ActivityPanelContext);
  if (context === undefined) {
    throw new Error('useActivityPanel must be used within an ActivityPanelProvider');
  }
  return context;
}
