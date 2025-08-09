
'use client';

import { useEffect, useState, useCallback } from 'react';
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

    const balanceColumns = useCallback(async (
        sections: any[], 
        {
            gridId = 'healthTopicsGrid',
            measureId = 'measureBin'
        } = {}
    ) => {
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
            if (window.innerWidth <= 640) return 1;
            if (window.innerWidth <= 1024) return 2;
            return 3;
        };
        const cols = getColumnCount();

        const sectionHTML = (s: { heading: string, items: {name: string, slug: string}[]}) => `
            <div class="section mb-6 break-inside-avoid">
                <h3 class="text-lg font-bold font-headline mb-3 text-card-foreground">${s.heading}</h3>
                <ul class="space-y-0">
                    ${(s.items || []).map(i => `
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

        for (const block of blocks) {
            const lightestColumn = columns.reduce((prev, curr) => (curr.height < prev.height ? curr : prev));
            lightestColumn.blocks.push(block);
            lightestColumn.height += block.height;
        }

        grid.innerHTML = columns
            .map(col => `<div class="health-topic-col">${col.blocks.map(b => b.html).join('')}</div>`)
            .join('');

    }, []);

    useEffect(() => {
        const fetchAndRenderTopics = async () => {
            setLoading(true);
            try {
                const topicsCollection = collection(db, 'health_topics');
                const q = query(topicsCollection, orderBy('category'));
                const querySnapshot = await getDocs(q);
                const topicsData = querySnapshot.docs.map(doc => doc.data() as HealthTopicCategory);
                setHealthTopics(topicsData);
                
                const sections = topicsData.map(section => ({
                    heading: section.category,
                    items: section.topics.map(topic => ({
                        name: topic,
                        slug: createSlug(topic)
                    }))
                }));

                await balanceColumns(sections);

                const debounce = (func: Function, delay: number) => {
                    let timeout: NodeJS.Timeout;
                    return (...args: any[]) => {
                        clearTimeout(timeout);
                        timeout = setTimeout(() => func(...args), delay);
                    };
                };

                const handleResize = debounce(() => balanceColumns(sections), 150);
                window.addEventListener('resize', handleResize);
                
                if (document.fonts) {
                    document.fonts.ready.then(() => balanceColumns(sections));
                }

                return () => {
                    window.removeEventListener('resize', handleResize);
                    const bin = document.getElementById('measureBin');
                    if (bin && bin.parentElement === document.body) {
                        document.body.removeChild(bin);
                    }
                };
            } catch (error) {
                console.error("Error fetching or rendering health topics:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAndRenderTopics();
    }, [balanceColumns]);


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
                        {Array.from({ length: 3 }).map((_, i) => (
                             <div key={i} className="space-y-6">
                                {Array.from({ length: 3 }).map((_, j) => (
                                    <div key={j} className="space-y-3">
                                        <Skeleton className="h-6 w-3/4" />
                                        <Skeleton className="h-5 w-full" />
                                        <Skeleton className="h-5 w-full" />
                                        <Skeleton className="h-5 w-full" />
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div id="healthTopicsGrid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 items-start">
                        {/* Content is injected by JS */}
                    </div>
                )}
            </CardContent>
        </Card>
    </div>
    );
}
