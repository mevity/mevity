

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
            <Card>
                <CardHeader className="bg-muted/30 p-8">
                    <CardTitle>Browse by City</CardTitle>
                    <CardDescription className="text-base">Find {modality.name} practitioners in a specific city within {state.name}.</CardDescription>
                </CardHeader>
                <CardContent className="p-8">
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
