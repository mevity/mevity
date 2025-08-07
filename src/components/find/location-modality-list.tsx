
'use client';

import Link from 'next/link';
import { popularModalities } from '@/lib/mock-data';

interface LocationModalityListProps {
    city: string;
    state: string;
    countryCode: string;
}

export default function LocationModalityList({ city, state, countryCode }: LocationModalityListProps) {
    const createSlug = (text: string) => {
        return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
    };

    const stateSlug = createSlug(state);
    const citySlug = createSlug(city);
    const countryPrefix = countryCode === 'us' ? '' : `/${countryCode}`;

    return (
        <>
            {popularModalities.map((modality) => {
                const modalitySlug = createSlug(modality);
                const href = `${countryPrefix}/find/${modalitySlug}/${stateSlug}/${citySlug}`;
                return (
                    <li key={modality}>
                        <Link
                            href={href}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                            {modality} in {city}
                        </Link>
                    </li>
                );
            })}
             <li>
                <Link
                    href={`/find`} // Placeholder link, will eventually go to a city-specific modality page
                    className="text-sm font-semibold text-primary hover:underline transition-colors"
                >
                    All Modalities in {city}
                </Link>
            </li>
        </>
    );
}
