
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { countries } from '@/lib/mock-data';
import { Button } from '../ui/button';
import { ScrollArea, ScrollBar } from '../ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { MapPin, ChevronRight } from 'lucide-react';
import type { Country } from '@/lib/mock-data';

export default function LocationList() {
  const [selectedCountry, setSelectedCountry] = useState<Country>(countries[0]);

  return (
    <Card>
      <CardHeader className="bg-muted/30 p-8">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-3xl font-bold font-headline">Find Practitioners by Location</CardTitle>
            <CardDescription className="max-w-2xl mt-2 text-base">
              Browse practitioners by country and state/region to find the perfect match near you.
            </CardDescription>
          </div>
          <div className="hidden lg:block">
            <MapPin className="h-24 w-24 text-primary/10" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="relative">
          <ScrollArea className="w-full whitespace-nowrap">
            <div className="flex w-max space-x-2">
              {countries.map((country) => (
                <Button
                  key={country.name}
                  variant={selectedCountry.name === country.name ? 'default' : 'outline'}
                  onClick={() => setSelectedCountry(country)}
                  className="rounded-full"
                >
                  {country.name}
                </Button>
              ))}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-2">
          {selectedCountry.states.map((state) => (
            <div key={state.name}>
              <Link href={`/find/${selectedCountry.code}/${state.code}`}>
                 <p className="flex items-center justify-between text-muted-foreground hover:text-primary font-medium transition-colors py-2">
                    <span>{state.name}</span>
                    <ChevronRight className="h-4 w-4" />
                 </p>
              </Link>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
