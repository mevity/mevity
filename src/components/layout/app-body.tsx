
'use client';

import { usePathname } from 'next/navigation';
import { Sidebar, SidebarInset, useSidebar } from '@/components/ui/sidebar';
import MainNav from '@/components/layout/main-nav';
import { useAuth } from '@/contexts/AuthContext';
import { Skeleton } from '../ui/skeleton';
import ActivityPanel from './activity-panel';
import { useState } from 'react';

const AppBodyLayout = ({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) => {
  const pathname = usePathname();
  const isLandingPage = pathname === '/';
  const { user, loading } = useAuth();
  const [isActivityPanelOpen, setIsActivityPanelOpen] = useState(false);


  if (isLandingPage) {
    return <>{children}</>;
  }
  
  if (loading) {
     return (
       <div className="flex h-screen">
        <div className="w-16 md:w-64 p-4 border-r">
          <Skeleton className="h-10 w-full mb-4" />
          <div className="space-y-2">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        </div>
        <div className="flex-1 p-8">
           <Skeleton className="h-full w-full" />
        </div>
       </div>
     );
  }
  
  return (
    <>
      <Sidebar>
        <MainNav 
            isActivityPanelOpen={isActivityPanelOpen} 
            setActivityPanelOpen={setIsActivityPanelOpen} 
        />
      </Sidebar>
      <ActivityPanel 
        isPanelOpen={isActivityPanelOpen} 
        closePanel={() => setIsActivityPanelOpen(false)}
      />
      <SidebarInset>{children}</SidebarInset>
    </>
  );
}

export default AppBodyLayout;
