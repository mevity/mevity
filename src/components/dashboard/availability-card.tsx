
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Separator } from '@/components/ui/separator';
import { Trash2 } from 'lucide-react';

type DayAvailability = {
  day: string;
  available: boolean;
  start: string;
  end: string;
};

type DateOverride = {
  available: boolean;
  start: string;
  end: string;
};

const initialAvailability: DayAvailability[] = [
  { day: 'Sun', available: false, start: '09:00', end: '17:00' },
  { day: 'Mon', available: true, start: '09:00', end: '17:00' },
  { day: 'Tue', available: true, start: '09:00', end: '17:00' },
  { day: 'Wed', available: true, start: '09:00', end: '17:00' },
  { day: 'Thu', available: true, start: '09:00', end: '17:00' },
  { day: 'Fri', available: true, start: '09:00', end: '17:00' },
  { day: 'Sat', available: false, start: '09:00', end: '17:00' },
];

export default function AvailabilityCard() {
  const [availability, setAvailability] = useState(initialAvailability);
  const [dateOverrides, setDateOverrides] = useState<Record<string, DateOverride>>({});
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  
  // State for the override inputs
  const [overrideAvailable, setOverrideAvailable] = useState(true);
  const [overrideStart, setOverrideStart] = useState('09:00');
  const [overrideEnd, setOverrideEnd] = useState('17:00');

  useEffect(() => {
    if (selectedDate) {
      const dateKey = selectedDate.toISOString().split('T')[0];
      const existingOverride = dateOverrides[dateKey];
      if (existingOverride) {
        setOverrideAvailable(existingOverride.available);
        setOverrideStart(existingOverride.start);
        setOverrideEnd(existingOverride.end);
      } else {
        // Reset to default when selecting a new date without an override
        setOverrideAvailable(true);
        setOverrideStart('09:00');
        setOverrideEnd('17:00');
      }
    }
  }, [selectedDate, dateOverrides]);

  const handleAvailabilityChange = (day: string, field: 'available' | 'start' | 'end', value: boolean | string) => {
    setAvailability(prev => 
      prev.map(item => 
        item.day === day ? { ...item, [field]: value } : item
      )
    );
  };
  
  const handleSetOverride = () => {
    if (selectedDate) {
      const dateKey = selectedDate.toISOString().split('T')[0];
      setDateOverrides(prev => ({
        ...prev,
        [dateKey]: {
          available: overrideAvailable,
          start: overrideStart,
          end: overrideEnd,
        },
      }));
    }
  };

  const handleRemoveOverride = () => {
    if (selectedDate) {
      const dateKey = selectedDate.toISOString().split('T')[0];
      const newOverrides = { ...dateOverrides };
      delete newOverrides[dateKey];
      setDateOverrides(newOverrides);
    }
  };

  const dateKey = selectedDate ? selectedDate.toISOString().split('T')[0] : '';
  const hasOverride = dateOverrides.hasOwnProperty(dateKey);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Your Availability</CardTitle>
        <CardDescription>Set your standard weekly hours and add specific date overrides for holidays or custom schedules.</CardDescription>
      </CardHeader>
      <CardContent className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Hours Section */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Weekly Hours</h3>
          <div className="space-y-3">
            {availability.map(({ day, available, start, end }) => (
              <div key={day} className="flex items-center gap-4 p-3 rounded-lg bg-muted/50">
                <p className="font-medium w-12">{day}</p>
                 <Switch
                  checked={available}
                  onCheckedChange={checked => handleAvailabilityChange(day, 'available', checked)}
                  aria-label={`Toggle availability for ${day}`}
                />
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
                    <p className="text-muted-foreground text-sm flex-1">Unavailable</p>
                  )}
                </div>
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
                modifiers={{ overridden: Object.keys(dateOverrides).map(d => new Date(d + 'T00:00:00')) }}
                modifiersStyles={{ overridden: {
                    boxShadow: 'inset 0 0 0 1.5px currentColor',
                    borderRadius: '9999px',
                }}}
              />
              <Separator className="my-4"/>
              <div className="w-full space-y-4 text-center">
                  <p className="font-medium">
                      {selectedDate ? selectedDate.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Select a date'}
                  </p>
                  <div className="w-full max-w-sm mx-auto space-y-4 px-4">
                    <div className="flex items-center justify-center gap-4">
                      <Label htmlFor="override-available">Available</Label>
                      <Switch id="override-available" checked={overrideAvailable} onCheckedChange={setOverrideAvailable} />
                    </div>
                    {overrideAvailable && (
                      <div className="flex items-center gap-2">
                        <Input type="time" value={overrideStart} onChange={e => setOverrideStart(e.target.value)} />
                        <span>-</span>
                        <Input type="time" value={overrideEnd} onChange={e => setOverrideEnd(e.target.value)} />
                      </div>
                    )}
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
                      <Button variant="outline" onClick={handleSetOverride}>{hasOverride ? 'Update Custom Hours' : 'Set Custom Hours'}</Button>
                      {hasOverride && (
                          <Button variant="destructive" size="icon" onClick={handleRemoveOverride}>
                              <Trash2 className="h-4 w-4"/>
                          </Button>
                      )}
                    </div>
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
