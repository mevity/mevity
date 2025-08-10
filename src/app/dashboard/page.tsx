
'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CalendarCheck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { users, type User } from '@/lib/mock-data';
import MemberDashboard from '@/components/dashboard/member-dashboard';
import PractitionerDashboard from '@/components/dashboard/practitioner-dashboard';
import DashboardStats from '@/components/dashboard/dashboard-stats';
import type { Timestamp } from 'firebase/firestore';
import PageContainer from '@/components/layout/page-container';

export type Booking = {
  id: string;
  userId: string;
  practitionerId: string;
  practitionerName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  time: string;
  price: number;
  status: 'confirmed' | 'cancelled';
  createdAt: Timestamp;
};


export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [appUser, setAppUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (authLoading) return;
    
    if (user) {
      // In a real app, you would fetch the user profile from Firestore
      // using user.uid to get their role.
      // For this demo, we'll find them in the mock data by email.
      const foundUser = users.find(u => u.username === 'drevelynreed'); // Simulate finding a practitioner
      // const foundUser = users.find(u => u.username === 'janedoe'); // Simulate finding a member
      setAppUser(foundUser || null);
    } else {
      setAppUser(null);
    }
    setLoading(false);
  }, [user, authLoading]);

  if (loading || authLoading) {
    return (
      <PageContainer>
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-4 w-64 mt-2" />
                </div>
                <Skeleton className="h-10 w-40" />
            </div>
            <DashboardStats.Skeleton />
            <Skeleton className="h-10 w-full" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
            </div>
        </div>
      </PageContainer>
    );
  }

  if (!user) {
    return (
      <PageContainer>
        <Alert>
          <CalendarCheck className="h-4 w-4" />
          <AlertTitle>Please Log In</AlertTitle>
          <AlertDescription>
            You need to be logged in to view your dashboard.
            <Button asChild className="mt-4 ml-auto block">
              <Link href="/login">Login</Link>
            </Button>
          </AlertDescription>
        </Alert>
      </PageContainer>
    );
  }

  if (!appUser) {
    // This case would happen if a Firebase user exists but they don't have a profile in our database yet
     return (
        <PageContainer>
            <Alert variant="destructive">
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>Could not load user profile. Please contact support.</AlertDescription>
            </Alert>
        </PageContainer>
    );
  }

  return appUser.role === 'practitioner' 
    ? <PractitionerDashboard practitioner={appUser} /> 
    : <MemberDashboard member={appUser} />;
}
