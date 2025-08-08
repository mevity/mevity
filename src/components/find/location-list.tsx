
'use client';

import Link from 'next/link';
import { countries } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { MapPin, ChevronRight } from 'lucide-react';
import type { Country } from '@/lib/mock-data';
import { useParams, notFound } from 'next/navigation';

export default function LocationList() {
  const params = useParams();
  const countryCode = params.country_code as string;
  const selectedCountry = countries.find(c => c.code === countryCode);

  if (!selectedCountry) {
    // Or render a friendly "country not supported" message
    return notFound();
  }

  return (
    <Card>
      <CardHeader className="bg-muted/30 p-8">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-3xl font-bold font-headline">Find Practitioners by Location in {selectedCountry.name}</CardTitle>
            <CardDescription className="max-w-2xl mt-2 text-base">
              Browse practitioners by state/region to find the perfect match near you.
            </CardDescription>
          </div>
          <div className="hidden lg:block">
            <MapPin className="h-24 w-24 text-primary/10" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-2">
          {selectedCountry.states.map((state) => (
            <div key={state.name}>
              <Link href={`/${selectedCountry.code}/find/${state.code}`}>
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
