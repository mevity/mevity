
'use client';

import Link from 'next/link';
import { popularModalities } from '@/lib/mock-data';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChevronRight } from 'lucide-react';
import type { Country, State } from '@/lib/mock-data';

interface CityListProps {
  countryCode: string;
  state: State;
}

export default function CityList({ countryCode, state }: CityListProps) {
    const createSlug = (text: string) => {
        return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    };
    
    const countryPath = `/${countryCode}`;
    const stateSlug = createSlug(state.code);

    return (
        <div className="container mx-auto p-6 md:p-8">
            <div className="mb-6">
                 <Link href={`${countryPath}/find?tab=locations`}>
                    <p className="text-sm text-primary hover:underline">&larr; Back to all locations</p>
                </Link>
                <h1 className="text-3xl font-bold font-headline mt-2">
                    Practitioners in {state.name}
                </h1>
                <p className="text-lg text-muted-foreground mt-1">
                    Find the best practitioners for your needs by browsing cities or modalities.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Browse by City</CardTitle>
                        <CardDescription>Find practitioners in a specific city within {state.name}.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                            {state.cities.map(city => {
                                const citySlug = createSlug(city.name);
                                const href = `${countryPath}/find/best/${stateSlug}/${citySlug}`; 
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
                 <Card>
                    <CardHeader>
                        <CardTitle>Browse by Modality</CardTitle>
                        <CardDescription>Find a specific type of practitioner available in {state.name}.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                            {popularModalities.map(modality => {
                                const modalitySlug = createSlug(modality);
                                const href = `${countryPath}/find/${modalitySlug}/${stateSlug}/near-me`;
                                return (
                                    <Link key={modality} href={href}>
                                        <p className="flex items-center justify-between text-muted-foreground hover:text-primary font-medium transition-colors py-2">
                                            <span>{modality}</span>
                                            <ChevronRight className="h-4 w-4" />
                                        </p>
                                    </Link>
                                )
                            })}
                         </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

