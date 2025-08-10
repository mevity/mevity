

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
            <CardHeader className="bg-muted/30 p-6">
                <div>
                    <CardTitle>Find Trusted Wellness & Alternative Health Practitioners by Category</CardTitle>
                    <CardDescription className="max-w-2xl mt-2 text-base">
                        Explore our comprehensive directory of wellness and alternative health practices, organized by category, to easily find the right practitioner for your needs today.
                    </CardDescription>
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
