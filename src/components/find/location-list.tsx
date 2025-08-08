
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import type { Country } from '@/lib/mock-data';
import { Skeleton } from '../ui/skeleton';
import React from 'react';

const createSlug = (text: string) => {
  if (!text) return '';
  return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
};

interface LocationListProps {
  country: Country;
  modality: { name: string; slug: string };
}

export default function LocationList({ country, modality }: LocationListProps) {

  if (!country) {
    return (
      <>
        <div className="mb-6">
           <Skeleton className="h-10 w-3/4" />
           <Skeleton className="h-6 w-1/2 mt-2" />
        </div>
        <Card>
            <CardHeader>
                <Skeleton className="h-8 w-1/4" />
            </CardHeader>
            <CardContent className="p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-4">
                {Array.from({ length: 20 }).map((_, i) => (
                <Skeleton key={i} className="h-8 w-full" />
                ))}
            </div>
            </CardContent>
        </Card>
      </>
    );
  }

  return (
    <>
        <div className="mb-6">
            <h1 className="text-3xl font-bold font-headline mt-2">
                Find {modality.name} in {country.name}
            </h1>
            <p className="text-lg text-muted-foreground mt-1">
                Browse practitioners by state/region to find the perfect match near you.
            </p>
        </div>
        <Card>
            <CardHeader>
                <CardTitle>Browse by State/Region</CardTitle>
            </CardHeader>
            <CardContent>
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-0">
                {country.states.map((state) => (
                    <li key={state.name} className="border-b">
                    <Link href={`/${country.code}/find/${modality.slug}/${createSlug(state.name)}`} 
                        className="block py-2 text-muted-foreground transition-colors duration-300 hover:text-card-foreground">
                            {state.name}
                    </Link>
                    </li>
                ))}
                </ul>
            </CardContent>
        </Card>
    </>
  );
}
