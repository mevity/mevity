
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useEffect, useState } from 'react';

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
        category: 'Mind-Body & Movement Therapies',
        items: [
            'Meditation Teachers',
            'Yoga Instructors',
            'Tai Chi & Qigong Instructors',
            'Breathwork Facilitators',
            'Somatic Therapists',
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

type Column = {
  weight: number;
  html: string;
};

export default function ModalityList() {
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    function getColumnCount() {
      if (typeof window === 'undefined') return 3;
      if (window.matchMedia('(max-width: 768px)').matches) return 1;
      if (window.matchMedia('(max-width: 1024px)').matches) return 2;
      return 3;
    }

    function renderBalancedColumns() {
      const numCols = getColumnCount();
      const blocks = modalitiesData.map(category => ({
        html: `
          <div class="mb-6 break-inside-avoid">
            <h3 class="text-lg font-bold font-headline mb-3 text-card-foreground">${category.category}</h3>
            <ul class="space-y-0">
              ${category.items.map(item => `
                <li class="border-b border-border">
                  <a href="/find/${createSlug(item)}" class="block py-2 text-muted-foreground transition-all duration-300 hover:text-card-foreground">
                    ${item}
                  </a>
                </li>
              `).join('')}
            </ul>
          </div>
        `,
        weight: (category.items.length || 1) + 1 // +1 for the heading
      }));
      
      const newColumns: Column[] = Array.from({ length: numCols }, () => ({ weight: 0, html: '' }));

      blocks.sort((a, b) => b.weight - a.weight).forEach(block => {
        const lightestColumn = newColumns.sort((a, b) => a.weight - b.weight)[0];
        lightestColumn.weight += block.weight;
        lightestColumn.html += block.html;
      });

      setColumns(newColumns);
    }
    
    renderBalancedColumns();
    window.addEventListener('resize', renderBalancedColumns);
    return () => window.removeEventListener('resize', renderBalancedColumns);

  }, []);

  return (
    <Card>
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
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8">
          {columns.map((col, index) => (
            <div key={index} dangerouslySetInnerHTML={{ __html: col.html }} />
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
