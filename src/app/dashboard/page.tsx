
'use client';

import { useEffect, useState } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/contexts/AuthContext';
import BookingCard from '@/components/dashboard/booking-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CalendarCheck } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export type Booking = {
  id: string;
  practitionerName: string;
  serviceName: string;
  date: string;
  time: string;
  price: number;
  status: 'confirmed' | 'cancelled';
};

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setLoading(false);
      return;
    }

    const fetchBookings = async () => {
      setLoading(true);
      setError(null);
      try {
        const bookingsRef = collection(db, 'bookings');
        const q = query(
          bookingsRef,
          where('userId', '==', user.uid),
          orderBy('createdAt', 'desc')
        );
        const querySnapshot = await getDocs(q);
        const userBookings = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        })) as Booking[];
        setBookings(userBookings);
      } catch (err) {
        console.error('Error fetching bookings:', err);
        setError('Failed to load your bookings. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user, authLoading]);

  const handleBookingUpdate = (updatedBooking: Booking) => {
    setBookings(prevBookings =>
      prevBookings.map(b => (b.id === updatedBooking.id ? updatedBooking : b))
    );
  };

  const upcomingBookings = bookings.filter(b => new Date(b.date) >= new Date() && b.status === 'confirmed');
  const pastBookings = bookings.filter(b => new Date(b.date) < new Date() || b.status !== 'confirmed');

  return (
    <div className="container mx-auto p-6 md:p-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">My Dashboard</h1>

      {loading && (
        <div className="space-y-6">
            <div>
                <Skeleton className="h-8 w-48 mb-4" />
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Skeleton className="h-48 w-full rounded-lg" />
                    <Skeleton className="h-48 w-full rounded-lg" />
                </div>
            </div>
             <div>
                <Skeleton className="h-8 w-48 mb-4" />
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    <Skeleton className="h-48 w-full rounded-lg" />
                </div>
            </div>
        </div>
      )}

      {!loading && !user && (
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
      )}

      {!loading && user && (
        <>
            {error && (
                 <Alert variant="destructive">
                    <AlertTitle>Error</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}

            <div className="space-y-10">
                <section>
                    <h2 className="text-2xl font-bold font-headline mb-4">Upcoming Bookings</h2>
                    {upcomingBookings.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {upcomingBookings.map(booking => (
                            <BookingCard key={booking.id} booking={booking} onBookingUpdate={handleBookingUpdate}/>
                        ))}
                        </div>
                    ) : (
                         <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-lg">
                            <p className="mb-4">You have no upcoming bookings.</p>
                             <Button asChild>
                                <Link href="/us/find">Find a Practitioner</Link>
                            </Button>
                        </div>
                    )}
                </section>
                
                 <section>
                    <h2 className="text-2xl font-bold font-headline mb-4">Past & Cancelled Bookings</h2>
                    {pastBookings.length > 0 ? (
                        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {pastBookings.map(booking => (
                            <BookingCard key={booking.id} booking={booking} onBookingUpdate={handleBookingUpdate}/>
                        ))}
                        </div>
                    ) : (
                        <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-lg">
                            <p>Your past bookings will appear here.</p>
                        </div>
                    )}
                </section>
            </div>
        </>
      )}
    </div>
  );
}
