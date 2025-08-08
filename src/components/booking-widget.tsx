
'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import type { Practitioner } from '@/lib/mock-data';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';

type BookingWidgetProps = {
  practitioner: Practitioner;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

const services = [
  { id: '1', name: 'Initial Consultation', duration: 60, price: 150 },
  { id: '2', name: 'Follow-up Session', duration: 30, price: 75 },
  { id: '3', name: 'Group Class Drop-in', duration: 60, price: 25 },
];

// Mock available time slots for a given day
const timeSlots = [
  '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'
];

export default function BookingWidget({ practitioner, isOpen, onOpenChange }: BookingWidgetProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(services[0].id);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | undefined>();
  const [step, setStep] = useState(1);
  const [isBooking, setIsBooking] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const selectedService = services.find(s => s.id === selectedServiceId);

  const handleNextStep = () => {
    if (step === 1 && selectedServiceId) {
      setStep(2);
    } else if (step === 2 && selectedDate && selectedTime) {
      setStep(3);
    }
  }

  const handleBook = async () => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: 'You must be logged in to book a session.',
      });
      return;
    }
    if (!selectedService || !selectedDate || !selectedTime) {
        toast({
            variant: 'destructive',
            title: 'Missing Information',
            description: 'Please ensure all booking details are selected.',
        });
        return;
    }

    setIsBooking(true);
    try {
      await addDoc(collection(db, 'bookings'), {
        userId: user.uid,
        practitionerId: practitioner.id,
        practitionerName: practitioner.name,
        serviceId: selectedService.id,
        serviceName: selectedService.name,
        date: selectedDate.toISOString().split('T')[0], // Store date as YYYY-MM-DD
        time: selectedTime,
        price: selectedService.price,
        status: 'confirmed',
        createdAt: serverTimestamp(),
      });
      toast({
        title: 'Booking Confirmed!',
        description: `Your session with ${practitioner.name} is scheduled.`,
      });
      onOpenChange(false);
    } catch (error) {
      console.error("Booking error:", error);
      toast({
        variant: 'destructive',
        title: 'Booking Failed',
        description: 'There was a problem confirming your booking. Please try again.',
      });
    } finally {
        setIsBooking(false);
    }
  }
  
  const reset = () => {
    setStep(1);
    setSelectedServiceId(services[0].id);
    setSelectedDate(new Date());
    setSelectedTime(undefined);
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
      if (!open) {
        reset();
      }
      onOpenChange(open);
    }}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Book a session with {practitioner.name}</DialogTitle>
          <DialogDescription>
            {step === 1 && "Select a service to get started."}
            {step === 2 && "Choose a date and time for your session."}
            {step === 3 && "Confirm your booking details."}
          </DialogDescription>
        </DialogHeader>

        <div className="py-4 space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <Label htmlFor="service">Service</Label>
              <Select onValueChange={setSelectedServiceId} defaultValue={selectedServiceId}>
                <SelectTrigger id="service">
                  <SelectValue placeholder="Select a service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map(service => (
                    <SelectItem key={service.id} value={service.id}>
                      {service.name} ({service.duration} min) - ${service.price}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {step === 2 && (
             <div className="flex flex-col md:flex-row gap-4">
                <div className="flex justify-center">
                    <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        className="rounded-md border"
                        disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1)) }
                    />
                </div>
                <div className="flex-1">
                    <h3 className="text-center font-semibold mb-2">Available Times</h3>
                    <RadioGroup 
                        value={selectedTime}
                        onValueChange={setSelectedTime}
                        className="grid grid-cols-2 gap-2"
                    >
                        {timeSlots.map(time => (
                            <div key={time} className="flex items-center">
                                <RadioGroupItem value={time} id={time} className="peer sr-only" />
                                <Label 
                                    htmlFor={time}
                                    className="w-full text-center rounded-md p-2 border-2 border-muted peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-primary/10 hover:bg-muted/50 cursor-pointer"
                                >
                                    {time}
                                </Label>
                            </div>
                        ))}
                    </RadioGroup>
                </div>
            </div>
          )}

          {step === 3 && selectedService && (
            <div className="space-y-4">
              <h4 className="font-semibold">Booking Summary</h4>
              <div className="p-4 bg-muted/50 rounded-lg space-y-2">
                <p><strong>Practitioner:</strong> {practitioner.name}</p>
                <p><strong>Service:</strong> {selectedService.name}</p>
                <p><strong>Date:</strong> {selectedDate?.toLocaleDateString()}</p>
                <p><strong>Time:</strong> {selectedTime}</p>
                <p className="text-lg font-bold"><strong>Total:</strong> ${selectedService.price.toFixed(2)}</p>
              </div>
            </div>
          )}
        </div>

        <DialogFooter>
            {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)} disabled={isBooking}>Back</Button>
            )}
            {step < 3 && (
                <Button onClick={handleNextStep} disabled={(step === 1 && !selectedServiceId) || (step === 2 && (!selectedDate || !selectedTime))}>Next</Button>
            )}
            {step === 3 && (
                <Button onClick={handleBook} disabled={isBooking}>
                  {isBooking && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isBooking ? 'Confirming...' : 'Confirm & Book'}
                </Button>
            )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
