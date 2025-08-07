
'use client';

import { useState } from 'react';
import { countries, popularModalities } from '@/lib/mock-data';
import Link from 'next/link';
import { Button } from '../ui/button';
import { ScrollArea, ScrollBar } from '../ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { MapPin } from 'lucide-react';
import LocationModalityList from './location-modality-list';

export default function LocationList() {
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);

  const createSlug = (text: string) => {
    return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
  };

  return (
    <Card>
        <CardHeader className="bg-muted/30 p-8">
            <div className="flex items-center justify-between">
                <div>
                    <CardTitle className="text-3xl font-bold font-headline">Find Practitioners by Location</CardTitle>
                    <CardDescription className="max-w-2xl mt-2 text-base">
                        Browse practitioners by country and city to find the perfect match near you.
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

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-8 gap-y-6">
            {selectedCountry.cities.map((city) => (
                <div key={city} className="space-y-2">
                    <h3 className="font-bold text-lg">{city}</h3>
                    <ul className="space-y-1.5">
                       <LocationModalityList city={city} country={selectedCountry.name} />
                    </ul>
                </div>
            ))}
        </div>
      </CardContent>
    </Card>
  );
}
