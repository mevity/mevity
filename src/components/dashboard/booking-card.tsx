
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useToast } from '@/hooks/use-toast';
import type { Booking } from '@/app/dashboard/page';
import { Calendar, Clock, DollarSign, User, X, Loader2, RefreshCw } from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { cn } from '@/lib/utils';

type BookingCardProps = {
  booking: Booking;
  onBookingUpdate: (booking: Booking) => void;
};

export default function BookingCard({ booking, onBookingUpdate }: BookingCardProps) {
  const { toast } = useToast();
  const [isCancelling, setIsCancelling] = useState(false);

  const handleCancelBooking = async () => {
    setIsCancelling(true);
    try {
      const bookingRef = doc(db, 'bookings', booking.id);
      await updateDoc(bookingRef, {
        status: 'cancelled',
      });
      toast({
        title: 'Booking Cancelled',
        description: 'Your booking has been successfully cancelled.',
      });
      onBookingUpdate({ ...booking, status: 'cancelled' });
    } catch (error) {
      console.error('Error cancelling booking:', error);
      toast({
        variant: 'destructive',
        title: 'Cancellation Failed',
        description: 'There was a problem cancelling your booking. Please try again.',
      });
    } finally {
      setIsCancelling(false);
    }
  };

  const isPast = new Date(booking.date) < new Date() && booking.status !== 'cancelled';

  return (
    <Card className={cn(
        "flex flex-col",
        (booking.status === 'cancelled' || isPast) && 'bg-muted/50 text-muted-foreground'
    )}>
      <CardHeader>
        <CardTitle className="text-lg">{booking.serviceName}</CardTitle>
        <CardDescription className="flex items-center gap-2 pt-1">
          <User className="h-4 w-4" /> With {booking.practitionerName}
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        <div className="flex items-center gap-3">
          <Calendar className="h-5 w-5" />
          <span>{new Date(booking.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
        </div>
        <div className="flex items-center gap-3">
          <Clock className="h-5 w-5" />
          <span>{booking.time}</span>
        </div>
        <div className="flex items-center gap-3">
          <DollarSign className="h-5 w-5" />
          <span className="font-semibold text-lg text-foreground/80">${booking.price.toFixed(2)}</span>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        {booking.status === 'confirmed' && !isPast && (
           <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive" size="sm">
                <X className="mr-2 h-4 w-4" /> Cancel Booking
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This will permanently cancel your booking with {booking.practitionerName}. This action cannot be undone.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Back</AlertDialogCancel>
                <AlertDialogAction onClick={handleCancelBooking} disabled={isCancelling}>
                  {isCancelling && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Confirm Cancellation
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        )}
         {booking.status === 'cancelled' && (
            <div className="flex items-center gap-2 text-destructive font-semibold">
                <X className="h-4 w-4" />
                <span>Cancelled</span>
            </div>
        )}
        {isPast && (
            <Button variant="secondary" size="sm">
                <RefreshCw className="mr-2 h-4 w-4" /> Book Again
            </Button>
        )}
        <div></div>
      </CardFooter>
    </Card>
  );
}
