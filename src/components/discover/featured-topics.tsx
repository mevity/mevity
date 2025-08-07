
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const topics = [
  { name: 'Gut Health', slug: 'gut-health' },
  { name: 'Stress & Anxiety', slug: 'stress-anxiety' },
  { name: 'Sleep Support', slug: 'sleep-support' },
  { name: 'Hormone Balance', slug: 'hormone-balance' },
  { name: 'Chronic Pain', slug: 'chronic-pain' },
  { name: 'Nutrition', slug: 'nutrition' },
  { name: 'Acupuncture', slug: 'acupuncture' },
  { name: 'Yoga', slug: 'yoga' },
];

export default function FeaturedTopics() {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 font-headline">Featured Wellness Topics</h2>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic) => (
          <Link key={topic.slug} href={`/explore?topic=${topic.slug}`} passHref>
            <Button variant="outline" size="lg">{topic.name}</Button>
          </Link>
        ))}
      </div>
    </section>
  );
}
