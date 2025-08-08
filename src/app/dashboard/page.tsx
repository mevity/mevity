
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DashboardStats from '@/components/dashboard/dashboard-stats';
import { useFollow } from '@/contexts/FollowContext';
import { useFriend } from '@/contexts/FriendContext';
import { courses } from '@/lib/mock-data';
import CourseCard from '@/components/course-card';
import EnrollmentDialog from '@/components/enrollment-dialog';

export type Booking = {
  id: string;
  practitionerName: string;
  serviceName: string;
  date: string;
  time: string;
  price: number;
  status: 'confirmed' | 'cancelled';
};

export type Course = (typeof courses)[0];

export default function DashboardPage() {
  const { user, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  const { followedPractitioners } = useFollow();
  const { friends } = useFriend();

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

  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course);
  };

  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold font-headline">My Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {user ? (user.displayName || user.email) : 'guest'}!
          </p>
        </div>
        <Button asChild className="mt-4 md:mt-0">
          <Link href="/us/find">Find a Practitioner</Link>
        </Button>
      </div>

      {loading && (
        <div className="space-y-6">
          <DashboardStats.Skeleton />
          <Skeleton className="h-10 w-full" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
            <Skeleton className="h-48 w-full rounded-lg" />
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

          <DashboardStats
            bookings={upcomingBookings.length}
            following={followedPractitioners.length}
            friends={friends.length}
          />

          <Tabs defaultValue="bookings" className="mt-8">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
              <TabsTrigger value="bookings">My Bookings</TabsTrigger>
              <TabsTrigger value="courses">My Courses</TabsTrigger>
              <TabsTrigger value="events">My Events</TabsTrigger>
              <TabsTrigger value="settings" asChild>
                <Link href="/settings">Account Settings</Link>
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="bookings" className="mt-6">
              <div className="space-y-10">
                <section>
                  <h2 className="text-2xl font-bold font-headline mb-4">Upcoming Bookings</h2>
                  {upcomingBookings.length > 0 ? (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                      {upcomingBookings.map(booking => (
                        <BookingCard key={booking.id} booking={booking} onBookingUpdate={handleBookingUpdate} />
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
              </div>
            </TabsContent>

            <TabsContent value="courses" className="mt-6">
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.length > 0 ? (
                    courses.map((course) => (
                      <CourseCard key={course.id} course={course} onEnroll={() => handleEnrollClick(course)} />
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-8 col-span-full">No courses available.</p>
                  )}
                </div>
            </TabsContent>

            <TabsContent value="events" className="mt-6">
               <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-lg">
                  <p className="mb-4">You have not registered for any events yet.</p>
                   <Button asChild>
                      <Link href="/discover">Discover Events</Link>
                  </Button>
                </div>
            </TabsContent>
          </Tabs>
        </>
      )}
      {selectedCourse && (
        <EnrollmentDialog
          course={selectedCourse}
          isOpen={!!selectedCourse}
          onOpenChange={(isOpen) => {
            if (!isOpen) {
              setSelectedCourse(null);
            }
          }}
        />
      )}
    </div>
  );
}
