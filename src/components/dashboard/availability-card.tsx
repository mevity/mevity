
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';
import { Trash2 } from 'lucide-react';

const initialAvailability = [
  { day: 'Sunday', available: false, start: '09:00', end: '17:00' },
  { day: 'Monday', available: true, start: '09:00', end: '17:00' },
  { day: 'Tuesday', available: true, start: '09:00', end: '17:00' },
  { day: 'Wednesday', available: true, start: '09:00', end: '17:00' },
  { day: 'Thursday', available: true, start: '09:00', end: '17:00' },
  { day: 'Friday', available: true, start: '09:00', end: '17:00' },
  { day: 'Saturday', available: false, start: '09:00', end: '17:00' },
];

export default function AvailabilityCard() {
  const [availability, setAvailability] = useState(initialAvailability);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const handleAvailabilityChange = (day: string, field: 'available' | 'start' | 'end', value: boolean | string) => {
    setAvailability(prev => 
      prev.map(item => 
        item.day === day ? { ...item, [field]: value } : item
      )
    );
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Your Availability</CardTitle>
        <CardDescription>Set your standard weekly hours and add specific date overrides for holidays or custom schedules.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Weekly Hours Section */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Weekly Hours</h3>
          <div className="space-y-3">
            {availability.map(({ day, available, start, end }) => (
              <div key={day} className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-3 rounded-lg bg-muted/50">
                <div className="flex items-center justify-between w-full sm:w-auto">
                   <p className="font-medium">{day}</p>
                   <Switch
                      checked={available}
                      onCheckedChange={checked => handleAvailabilityChange(day, 'available', checked)}
                      className="sm:hidden"
                    />
                </div>
                <div className="flex-1 w-full">
                  {available ? (
                    <div className="flex items-center gap-2">
                      <Input 
                          type="time" 
                          value={start} 
                          onChange={e => handleAvailabilityChange(day, 'start', e.target.value)}
                          className="w-full" />
                      <span>-</span>
                      <Input 
                          type="time" 
                          value={end} 
                          onChange={e => handleAvailabilityChange(day, 'end', e.target.value)}
                          className="w-full" />
                    </div>
                  ) : (
                    <p className="text-muted-foreground text-sm">Unavailable</p>
                  )}
                </div>
                <Switch
                  checked={available}
                  onCheckedChange={checked => handleAvailabilityChange(day, 'available', checked)}
                  className="hidden sm:flex"
                />
              </div>
            ))}
          </div>
        </div>
        
        {/* Date Overrides Section */}
        <div className="space-y-4">
            <h3 className="font-semibold text-lg">Date Overrides</h3>
            <div className="flex flex-col items-center p-3 rounded-lg bg-muted/50">
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={setSelectedDate}
                className="rounded-md"
              />
              <Separator className="my-4"/>
              <div className="w-full space-y-4 text-center">
                  <p className="font-medium">
                      {selectedDate ? selectedDate.toLocaleDateString() : 'Select a date'}
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                    <Button variant="outline">Set Custom Hours</Button>
                    <Button variant="destructive" size="icon">
                        <Trash2 className="h-4 w-4"/>
                    </Button>
                  </div>
              </div>
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button>Save Changes</Button>
      </CardFooter>
    </Card>
  );
}
