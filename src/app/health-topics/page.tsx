
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { HealthTopicCategory } from '@/lib/mock-data';
import Link from 'next/link';
import { Skeleton } from '@/components/ui/skeleton';

const createSlug = (text: string) => {
  if (!text) return '';
  return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
}

export default function HealthTopicsPage() {
    const [healthTopics, setHealthTopics] = useState<HealthTopicCategory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTopics = async () => {
            setLoading(true);
            try {
                const topicsCollection = collection(db, 'health_topics');
                const q = query(topicsCollection, orderBy('category'));
                const querySnapshot = await getDocs(q);
                const topicsData = querySnapshot.docs.map(doc => doc.data() as HealthTopicCategory);
                setHealthTopics(topicsData);
            } catch (error) {
                console.error("Error fetching health topics:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTopics();
    }, []);

    return (
    <div className="container mx-auto p-5 md:p-8 lg:p-10">
        <Card>
            <CardHeader className="bg-muted/30 p-8">
                <div className="flex items-center justify-between">
                    <div>
                        <CardTitle className="text-3xl font-bold font-headline">Explore Health Topics</CardTitle>
                        <CardDescription className="max-w-2xl mt-2 text-base">
                            Browse through our comprehensive list of health and wellness topics to find practitioners who specialize in the areas that matter most to you.
                        </CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="p-8">
                 {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8">
                        {Array.from({ length: 9 }).map((_, i) => (
                            <div key={i} className="space-y-4 mb-6">
                                <Skeleton className="h-6 w-3/4" />
                                <div className="space-y-3">
                                  <Skeleton className="h-5 w-full" />
                                  <Skeleton className="h-5 w-5/6" />
                                  <Skeleton className="h-5 w-full" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 items-start">
                        {healthTopics.map((category) => (
                            <div key={category.category} className="mb-6 break-inside-avoid">
                                <h3 className="text-lg font-bold font-headline mb-3 text-card-foreground">{category.category}</h3>
                                <ul className="space-y-0">
                                    {category.topics.map((topic) => (
                                        <li key={topic} className="border-b border-border">
                                            <Link href={`/health-topics/${createSlug(topic)}`} className="block py-2 text-muted-foreground transition-colors duration-300 hover:text-card-foreground">
                                                {topic}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
    );
}
