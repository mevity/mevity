
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { MapPin, ChevronRight } from 'lucide-react';
import type { Country } from '@/lib/mock-data';
import { useParams } from 'next/navigation';
import { Skeleton } from '../ui/skeleton';
import React from 'react';

const createSlug = (text: string) => {
  if (!text) return '';
  return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
};

interface LocationListProps {
  country: Country;
  modality: { name: string; slug: string };
  breadcrumbs: React.ReactNode;
}

export default function LocationList({ country, modality, breadcrumbs }: LocationListProps) {
  const params = useParams();
  const countryCode = params.country_code as string;

  if (!country) {
    return (
      <Card>
        <CardHeader className="bg-muted/30 p-8">
           <Skeleton className="h-10 w-3/4" />
           <Skeleton className="h-6 w-1/2 mt-2" />
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
        <CardHeader className="bg-muted/30 p-8">
            <div className="flex justify-between items-center mb-4">
                <Link href={`/${countryCode}/find`}>
                    <p className="text-sm text-primary hover:underline">&larr; Back to all modalities</p>
                </Link>
                {breadcrumbs}
            </div>
            <div className="flex items-center justify-between mt-2">
            <div>
                <CardTitle className="text-3xl font-bold font-headline">Find {modality.name} in {country.name}</CardTitle>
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
            {country.states.map((state) => (
                <div key={state.name}>
                <Link href={`/${country.code}/find/${modality.slug}/${createSlug(state.name)}`}>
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
