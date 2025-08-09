
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { allModalities } from '@/lib/mock-data';
import { ArrowRight, BookHeart, HeartPulse, Leaf, BrainCircuit, Users, Stethoscope } from 'lucide-react';
import { useMemo } from 'react';

const categoryIcons: Record<string, React.ElementType> = {
    'Massage & Bodywork Therapies': HeartPulse,
    'Mind-Body & Movement Therapies': BrainCircuit,
    'Counseling & Mental Health': Users,
    'Holistic & Alternative Medicine': Leaf,
    'Holistic Coaching & Wellness': BookHeart,
    'Pregnancy & Child Wellness Services': HeartPulse,
    'Nutrition & Herbal Therapies': Leaf,
    'Energy Healing & Spiritual Therapies': HeartPulse,
    'Chiropractic & Osteopathy': Stethoscope,
};


export default function HealthTopicsPage() {
  const healthTopics = useMemo(() => {
    const categories = [...new Set(allModalities.map(m => m.category))];
    return categories.map(category => ({
      name: category,
      slug: category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'),
      description: `Explore ${allModalities.filter(m => m.category === category).length} modalities related to ${category}.`,
      icon: categoryIcons[category] || Leaf,
    }));
  }, []);

  return (
    <div className="container mx-auto p-5 md:p-8 lg:p-10">
      <h1 className="text-3xl font-bold mb-6 font-headline">Health Topics</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {healthTopics.map((topic) => {
            const Icon = topic.icon;
            return (
              <Card key={topic.slug} className="flex flex-col">
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <div className="bg-primary/10 text-primary p-3 rounded-lg">
                            <Icon className="h-6 w-6" />
                        </div>
                        <CardTitle>{topic.name}</CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{topic.description}</p>
                </CardContent>
                <div className="p-6 pt-0">
                    <Link href={`/us/find`} passHref>
                        <Button variant="outline" className="w-full group">
                            Explore Modalities <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                        </Button>
                    </Link>
                </div>
              </Card>
            )
        })}
      </div>
    </div>
  );
}
