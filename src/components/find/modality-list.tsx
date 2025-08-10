

'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useParams } from 'next/navigation';
import type { Modality } from '@/lib/mock-data';
import Link from 'next/link';
import MasonryGrid from '../ui/masonry-grid';

interface ModalityListProps {
    modalities: Modality[];
}

export default function ModalityList({ modalities }: ModalityListProps) {
    const params = useParams();
    const countryCode = params.country_code as string || 'us';

    const sections = useMemo(() => {
        const grouped = modalities.reduce((acc, modality) => {
            const { category } = modality;
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(modality);
            return acc;
        }, {} as Record<string, Modality[]>);

        return Object.entries(grouped).map(([category, items]) => ({
            heading: category,
            items: items.map(item => ({ name: item.name, slug: item.id }))
        }));
    }, [modalities]);

    const renderModalityLink = (item: { name: string; slug: string }) => {
        const href = `/${countryCode}/find/${item.slug}`;
        return `
            <a href="${href}" data-next-link="true" class="block py-2 text-muted-foreground transition-colors duration-300 hover:text-card-foreground">
                ${item.name}
            </a>
        `;
    };

    return (
        <Card className="relative">
            <CardHeader className="bg-muted/30 p-8">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-3xl font-bold font-headline">Find Trusted Wellness & Alternative Health Practitioners by Category</CardTitle>
                        <CardDescription className="max-w-2xl mt-2 text-base">
                            Explore our comprehensive directory of wellness and alternative health practices, organized by category, to easily find the right practitioner for your needs today.
                        </CardDescription>
                    </div>
                    <div className="hidden lg:block">
                        <svg width="120" height="120" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary/10">
                            <path d="M60 10C87.6142 10 110 32.3858 110 60C110 87.6142 87.6142 110 60 110C32.3858 110 10 87.6142 10 60C10 44.2029 17.6534 30.1418 29.2893 21.0557M60 10C51.6468 10 43.6335 12.2889 36.6667 16.3333C36.6667 34.4118 46.8889 50.4444 60 55.6667C73.1111 50.4444 83.3333 34.4118 83.3333 16.3333C76.3665 12.2889 68.3532 10 60 10Z" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M60 55.6667V110" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                            <path d="M29.2893 21.0557C37.5641 33.3195 44.5204 47.9272 50.7107 63.3333M90.7107 21.0557C82.4359 33.3195 75.4796 47.9272 69.2893 63.3333" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-8">
                <MasonryGrid
                    sections={sections}
                    renderItem={renderModalityLink}
                    gridId="modalitiesGrid"
                />
            </CardContent>
        </Card>
    );

}
