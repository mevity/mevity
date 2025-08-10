
'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { HealthTopicCategory, HealthTopic } from '@/lib/mock-data';
import { Skeleton } from '@/components/ui/skeleton';
import Head from 'next/head';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';

const createSlug = (text: string) => {
  if (!text) return '';
  return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
}

interface EnrichedHealthTopicCategory extends HealthTopicCategory {
  id: string;
  topics: (HealthTopic & { slug: string })[];
};

export default function HealthTopicsPage() {
    const [healthTopics, setHealthTopics] = useState<EnrichedHealthTopicCategory[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchTopics = async () => {
            setLoading(true);
            try {
                const topicsCollection = collection(db, 'health_topics');
                const q = query(topicsCollection, orderBy('category'));
                const querySnapshot = await getDocs(q);
                const topicsData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...(doc.data() as HealthTopicCategory),
                    topics: doc.data().topics.map((t: HealthTopic) => ({...t, slug: createSlug(t.name || '')}))
                })) as EnrichedHealthTopicCategory[];
                setHealthTopics(topicsData);
            } catch (error) {
                console.error("Error fetching health topics:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTopics();
    }, []);

    const pageTitle = "Health & Wellness Topics – Explore Conditions, Support & Resources | Mevity";
    const pageDescription = "Browse health and wellness topics on Mevity. Find expert guidance, resources, and practitioners for the areas that matter most to you.";

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://mevity.com/"
            },
            {
            "@type": "ListItem",
            "position": 2,
            "name": "Health Topics",
            }
        ]
    };
     const webpageJsonLd = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": pageTitle,
        "description": pageDescription,
        "url": "https://mevity.com/health-topics",
        "breadcrumb": {
            "@id": "#breadcrumb"
        }
    };
    
    return (
    <>
      <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <script type="application/ld+json" id="breadcrumb">
            {JSON.stringify(breadcrumbJsonLd)}
        </script>
        <script type="application/ld+json">
            {JSON.stringify(webpageJsonLd)}
        </script>
      </Head>
      <div className="container mx-auto p-5 md:p-8 lg:p-10 pt-16">
        <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Explore Health Topics</h1>
            <Breadcrumb>
                <BreadcrumbList>
                    <BreadcrumbItem>
                    <BreadcrumbLink href="/">Home</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                    <BreadcrumbPage>Health Topics</BreadcrumbPage>
                    </BreadcrumbItem>
                </BreadcrumbList>
            </Breadcrumb>
        </div>
        <Card>
            <CardHeader className="bg-muted/30 p-8">
                <CardTitle>Health & Wellness Topics</CardTitle>
                <CardDescription className="max-w-2xl text-base">
                    Browse our comprehensive list of health and wellness topics to find practitioners who specialize in the areas that matter most to you.
                </CardDescription>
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
                            <div key={category.id} className="mb-6 break-inside-avoid">
                                <h3 className="text-lg font-bold font-headline mb-3 text-card-foreground">{category.category}</h3>
                                <ul className="space-y-0">
                                    {category.topics.map(topic => (
                                        <li key={topic.slug} className="border-b border-border">
                                            <Link href={`/health-topics/${topic.slug}`} className="block py-2 text-muted-foreground transition-colors duration-300 hover:text-card-foreground">
                                                {topic.name}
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
    </>
    );
}
