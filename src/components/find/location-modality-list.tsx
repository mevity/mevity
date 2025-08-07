
'use client';

import Link from 'next/link';
import { popularModalities } from '@/lib/mock-data';

interface LocationModalityListProps {
    city: string;
    country: string;
}

export default function LocationModalityList({ city, country }: LocationModalityListProps) {
    const createSlug = (text: string) => {
        return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    };

    const countrySlug = createSlug(country);
    const citySlug = createSlug(city);

    return (
        <>
            {popularModalities.map((modality) => {
                const modalitySlug = createSlug(modality);
                return (
                    <li key={modality}>
                        <Link
                            href={`/find/location/${countrySlug}/${citySlug}/${modalitySlug}`}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            {modality} in {city}
                        </Link>
                    </li>
                );
            })}
        </>
    );
}
