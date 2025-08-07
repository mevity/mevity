
'use client';

import { useEffect, useMemo, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const modalitiesData = [
  {
    category: 'Holistic & Alternative Medicine',
    items: [
      'Ayurvedic Practitioners',
      'Ayurvedic Bodyworkers',
      'Traditional Chinese Medicine Practitioners',
      'Acupuncturists',
      'Naturopaths',
      'Homeopaths',
      'Herbalists',
      'Integrative Medicine Practitioners',
      'Functional Medicine Practitioners',
      'Tibetan Medicine Practitioners',
    ],
  },
  {
    category: 'Mind-Body & Movement Therapies',
    items: [
      'Meditation Teachers',
      'Yoga Instructors',
      'Pilates',
      'Tai Chi & Qigong Instructors',
      'Breathwork Facilitators',
      'Somatic Therapists',
    ],
  },
  {
    category: 'Energy Healing & Spiritual Therapies',
    items: [
      'Reiki Practitioners',
      'Pranic Healing Practitioners',
      'Crystal Healers',
      'Sound Healers',
      'Polarity Therapists',
      'Reflexologists',
    ],
  },
  {
    category: 'Massage & Bodywork Therapies',
    items: [
      'Massage Therapists',
      'Swedish Massage Therapists',
      'Deep Tissue Massage Therapists',
      'Sports Massage Therapists',
      'Thai Massage Therapists',
      'Cupping Therapists',
      'Craniosacral Therapists',
      'Rolfing Practitioners',
      'Bowen Therapists',
      'Myofascial Release Therapists',
      'Trigger Point Release Therapists',
      'Acupressure Therapists',
    ],
  },
  {
    category: 'Chiropractic & Osteopathy',
    items: [
      'Chiropractors',
      'Osteopaths',
      'Physical Therapists',
      'Alexander Technique Teachers',
      'Feldenkrais Practitioners',
    ],
  },
  {
    category: 'Nutrition & Herbal Therapies',
    items: [
      'Aromatherapists',
      'Flower Essence Therapists',
      'Nutritionists',
      'Functional Nutritionists',
      'Ayurvedic Nutritionists',
      'Dietitians',
      'Weight Loss Coaches',
      'Allergy Specialists',
    ],
  },

  {
    category: 'Counseling & Mental Health',
    items: [
      'Counselors',
      'Psychologists',
      'Psychotherapists',
      'Hypnotherapists',
    ],
  },
  {
    category: 'Holistic Coaching & Wellness',
    items: [
      'Life Coaches',
      'Health Coaches',
      'Wellness Coaches',
      'Relationship Coaches',
      'NLP Coaches',
      'Spiritual Coaches',
    ],
  },
  {
    category: 'Pregnancy & Child Wellness Services',
    items: [
      'Prenatal Educators',
      'Doulas',
      'Prenatal Yoga Instructors',
      'Infant Massage Therapists',
    ],
  },
];

const createSlug = (text: string) => {
  return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
}

export default function ModalityList() {
    const sections = useMemo(() => modalitiesData.map(m => ({ heading: m.category, items: m.items })), []);

    const balanceModalities = useCallback(async (sections, {
        maxShortfallLines = 3,
        lineHeightPx = 24,
        gridId = 'modalitiesGrid',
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
            if (window.innerWidth <= 640) return 1;
            if (window.innerWidth <= 1024) return 2;
            return 3;
        };
        const cols = getColumnCount();

        const sectionHTML = (s: { heading: string, items: string[]}) => `
            <div class="section mb-6 break-inside-avoid">
                <h3 class="text-lg font-bold font-headline mb-3 text-card-foreground">${s.heading}</h3>
                <ul class="space-y-0">
                    ${(s.items || []).map(i => `
                        <li class="border-b border-border">
                             <a href="/find/${createSlug(i)}" class="block py-2 text-muted-foreground transition-colors duration-300 hover:text-card-foreground">
                                ${i}
                            </a>
                        </li>`).join('')}
                </ul>
            </div>`;
        
        if (cols < 3) {
             const gridClass = cols === 2 ? 'md:grid-cols-2' : 'grid-cols-1';
            grid.className = `grid ${gridClass} gap-x-8 items-start`;

            if (cols === 1) {
                grid.innerHTML = `<div class="modality-col">${sections.map(sectionHTML).join('')}</div>`;
                return;
            }
            if (cols === 2) {
                bin.innerHTML = sections.map(sectionHTML).join('');
                const blocks = Array.from(bin.children).map(el => ({html: el.outerHTML}));
                const mid = Math.ceil(blocks.length / 2);
                const col1Blocks = blocks.slice(0, mid);
                const col2Blocks = blocks.slice(mid);
                grid.innerHTML = `<div class="modality-col">${col1Blocks.map(b=>b.html).join('')}</div><div class="modality-col">${col2Blocks.map(b=>b.html).join('')}</div>`
                bin.innerHTML = '';
                return;
            }
        }
        
        grid.className = 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 items-start';

        const gridRect = grid.getBoundingClientRect();
        const styles = getComputedStyle(grid);
        const gap = parseFloat(styles.columnGap || styles.gap || '32') || 32;
        const colWidth = (gridRect.width - gap * (cols - 1)) / cols;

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

        const total = blocks.reduce((a, b) => a + b.height, 0);
        const target = Math.ceil(total / cols);
        const c1: any[] = [], c2: any[] = [], c3: any[] = [];
        let h1=0, h2=0;

        for (const b of blocks.sort((a,b)=>b.height - a.height)) {
            if (h1 < target) { c1.push(b); h1 += b.height; continue; }
            if (h2 < target) { c2.push(b); h2 += b.height; continue; }
            c3.push(b);
        }

        const sum = (arr: any[]) => arr.reduce((a,b)=>a+b.height,0);
        const maxShortfallPx = maxShortfallLines * lineHeightPx;

        let safety = 50;
        while (safety-- > 0) {
            h1 = sum(c1); h2 = sum(c2);
            let h3 = sum(c3);
            const taller = h1 >= h2 ? {arr:c1, h:h1} : {arr:c2, h:h2};
            const shortfall = taller.h - h3;
            if (shortfall <= maxShortfallPx) break;

            if (!taller.arr.length) break;
            const smallest = [...taller.arr].sort((a,b)=>a.height - b.height)[0];
            if (!smallest || h3 + smallest.height >= taller.h) break;

            taller.arr.splice(taller.arr.indexOf(smallest), 1);
            c3.unshift(smallest);
        }
        
         grid.innerHTML = [c1, c2, c3]
            .map(col => `<div class="modality-col">${col.map(b=>b.html).join('')}</div>`)
            .join('');
    }, []);

    useEffect(() => {
        const debounce = (func: Function, delay: number) => {
            let timeout: NodeJS.Timeout;
            return (...args: any[]) => {
                clearTimeout(timeout);
                timeout = setTimeout(() => func(...args), delay);
            };
        };

        const handleResize = debounce(() => balanceModalities(sections), 150);

        balanceModalities(sections);
        window.addEventListener('resize', handleResize);
        if (document.fonts) {
            document.fonts.ready.then(() => balanceModalities(sections));
        }

        return () => {
            window.removeEventListener('resize', handleResize);
            const bin = document.getElementById('measureBin');
            if (bin && bin.parentElement === document.body) {
                document.body.removeChild(bin);
            }
        };
    }, [sections, balanceModalities]);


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
                <div id="modalitiesGrid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 items-start">
                    {/* Content is injected by JS */}
                </div>
            </CardContent>
        </Card>
    );
}

    