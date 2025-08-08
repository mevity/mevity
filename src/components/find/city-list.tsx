
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';
import type { State } from '@/lib/mock-data';

interface CityListProps {
  countryCode: string;
  state: State;
  modality: { name: string; slug: string };
}

export default function CityList({ countryCode, state, modality }: CityListProps) {
    const createSlug = (text: string) => {
        return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    };
    
    const countryPath = `/${countryCode}`;
    const stateCodeSlug = createSlug(state.code);

    return (
        <div className="container mx-auto p-6 md:p-8">
            <div className="mb-6">
                 <Link href={`${countryPath}/find/${modality.slug}`}>
                    <p className="text-sm text-primary hover:underline">&larr; Back to {countryCode.toUpperCase()} Locations for {modality.name}</p>
                </Link>
                <h1 className="text-3xl font-bold font-headline mt-2">
                    {modality.name} in {state.name}
                </h1>
                <p className="text-lg text-muted-foreground mt-1">
                    Find practitioners by browsing cities below.
                </p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Browse by City</CardTitle>
                    <CardDescription>Find {modality.name} practitioners in a specific city within {state.name}.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-2">
                        {state.cities.map(city => {
                            const citySlug = createSlug(city.name);
                            const href = `${countryPath}/find/${modality.slug}/${stateCodeSlug}/${citySlug}`; 
                            return (
                                <Link key={city.name} href={href}>
                                    <p className="flex items-center justify-between text-muted-foreground hover:text-primary font-medium transition-colors py-2">
                                        <span>{city.name}</span>
                                        <ChevronRight className="h-4 w-4" />
                                    </p>
                                </Link>
                            )
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
