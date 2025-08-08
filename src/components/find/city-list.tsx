
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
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
    const stateCodeSlug = state.code.toLowerCase();

    return (
        <div>
            <div className="mb-6">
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
                    <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-0">
                        {state.cities.map(city => {
                            const citySlug = createSlug(city.name);
                            const href = `${countryPath}/find/${modality.slug}/${stateCodeSlug}/${citySlug}`; 
                            return (
                                <li key={city.name} className="border-b">
                                    <Link href={href}>
                                        <p className="block py-2 text-muted-foreground transition-colors duration-300 hover:text-card-foreground">
                                            {city.name}
                                        </p>
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}
