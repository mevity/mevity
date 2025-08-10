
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
    
    const balanceHealthTopics = useCallback(async (sections: EnrichedHealthTopicCategory[], {
        maxShortfallLines = 3,
        lineHeightPx = 24,
        gridId = 'healthTopicsGrid',
        measureId = 'measureBin'
    } = {}) => {
        const grid = document.getElementById(gridId);
        if (!grid) return;

        let bin = document.getElementById(measureId);
        if (!bin) {
            bin = document.createElement('div');
            bin.id = measureId;
            bin.className = "absolute -left-[9999px] top-0 invisible pointer-events-none";
            bin.setAttribute('aria-hidden', 'true');
            document.body.appendChild(bin);
        }

        const getColumnCount = () => {
            if (typeof window === 'undefined') return 3;
            if (window.innerWidth <= 768) return 1;
            if (window.innerWidth <= 1024) return 2;
            return 3;
        };
        const cols = getColumnCount();

        const sectionHTML = (s: EnrichedHealthTopicCategory) => `
            <div class="section mb-6 break-inside-avoid" data-id="${s.id}">
                <h3 class="text-lg font-bold font-headline mb-3 text-card-foreground">${s.category}</h3>
                <ul class="space-y-0">
                    ${(s.topics || []).map(i => `
                        <li class="border-b border-border">
                             <a href="/health-topics/${i.slug}" class="block py-2 text-muted-foreground transition-colors duration-300 hover:text-card-foreground">
                                ${i.name}
                            </a>
                        </li>`).join('')}
                </ul>
            </div>`;
        
        if (cols === 1) {
            grid.className = 'grid grid-cols-1 gap-x-8 items-start';
            grid.innerHTML = `<div class="health-topic-col">${sections.map(sectionHTML).join('')}</div>`;
            return;
        }

        const gridRect = grid.getBoundingClientRect();
        const styles = getComputedStyle(grid);
        const gap = parseFloat(styles.columnGap || styles.gap || '32') || 32;
        const colWidth = (gridRect.width - gap * (cols - 1)) / cols;
        
        grid.className = `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 items-start`;

        bin.style.width = `${colWidth}px`;
        if (styles.font) bin.style.font = styles.font;
        bin.style.lineHeight = styles.lineHeight;

        if (document.fonts && document.fonts.status !== 'loaded') {
            try { await document.fonts.ready; } catch {}
        }

        bin.innerHTML = sections.map(sectionHTML).join('');
        const nodes = Array.from(bin.children) as HTMLElement[];
        const blocks = nodes.map((el, i) => ({
            idx: i,
            height: el.getBoundingClientRect().height,
            html: el.outerHTML
        }));
        bin.innerHTML = '';

        if (!blocks.length) return;
        
        const columns = Array.from({ length: cols }, () => ({ blocks: [] as any[], height: 0 }));

        blocks.sort((a, b) => b.height - a.height);
        
        for (const block of blocks) {
            const lightestColumn = columns.reduce((prev, curr) => (curr.height < prev.height ? curr : prev));
            lightestColumn.blocks.push(block);
            lightestColumn.height += block.height;
        }

        if (cols === 3) {
            const c = columns.map(col => col.blocks);
            let [c1, c2, c3] = c;

            const sum = (arr: any[]) => arr.reduce((a,b)=>a+b.height,0);
            const maxShortfallPx = maxShortfallLines * lineHeightPx;
            
            let safety = 50;
            while (safety-- > 0) {
                let h1 = sum(c1); let h2 = sum(c2); let h3 = sum(c3);
                const heights = [{arr:c1, h:h1}, {arr:c2, h:h2}, {arr:c3, h:h3}].sort((a,b) => a.h - b.h);
                const shortest = heights[0];
                const tallest = heights[2];

                const shortfall = tallest.h - shortest.h;
                if (shortfall <= maxShortfallPx) break;

                if (!tallest.arr.length) break;
                const smallestInTallest = [...tallest.arr].sort((a,b)=>a.height - b.height)[0];

                if (!smallestInTallest || shortest.h + smallestInTallest.height >= tallest.h) break;

                tallest.arr.splice(tallest.arr.indexOf(smallestInTallest), 1);
                shortest.arr.unshift(smallestInTallest);
            }
             grid.innerHTML = [c1, c2, c3]
                .map(col => `<div class="health-topic-col">${col.blocks.map(b => b.html).join('')}</div>`)
                .join('');
        } else {
             grid.innerHTML = columns
                .map(col => `<div class="health-topic-col">${col.blocks.map(b => b.html).join('')}</div>`)
                .join('');
        }

    }, []);

    useEffect(() => {
        if (loading || healthTopics.length === 0) return;

        const debounce = (func: Function, delay: number) => {
            let timeout: NodeJS.Timeout;
            return (...args: any[]) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => func(...args), delay);
            };
        };

        const handleResize = debounce(() => balanceHealthTopics(healthTopics), 150);

        balanceHealthTopics(healthTopics);
        window.addEventListener('resize', handleResize);
        if (document.fonts) {
            document.fonts.ready.then(() => balanceHealthTopics(healthTopics));
        }

        return () => {
            window.removeEventListener('resize', handleResize);
            const bin = document.getElementById('measureBin');
            if (bin && bin.parentElement === document.body) {
                document.body.removeChild(bin);
            }
        };
    }, [healthTopics, loading, balanceHealthTopics]);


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
        "name": "Health & Wellness Topics – Explore Conditions, Support & Resources | Mevity",
        "description": "Browse health and wellness topics on Mevity. Find expert guidance, resources, and practitioners for the areas that matter most to you.",
        "url": "https://mevity.com/health-topics",
        "breadcrumb": {
            "@id": "#breadcrumb"
        }
    };


    return (
    <>
    <Head>
        <title>Health & Wellness Topics – Explore Conditions, Support & Resources | Mevity</title>
        <meta name="description" content="Browse health and wellness topics on Mevity. Find expert guidance, resources, and practitioners for the areas that matter most to you." />
        <script type="application/ld+json" id="breadcrumb">
            {JSON.stringify(breadcrumbJsonLd)}
        </script>
        <script type="application/ld+json">
            {JSON.stringify(webpageJsonLd)}
        </script>
    </Head>
    <div className="container mx-auto p-5 md:p-8 lg:p-10">
        <div className="flex justify-between items-center pb-8">
            <CardTitle className="text-3xl font-bold font-headline">Explore Health Topics</CardTitle>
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
                    <div id="healthTopicsGrid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 items-start">
                        {/* Content is dynamically injected by the balanceHealthTopics script */}
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
    </>
    );
}
