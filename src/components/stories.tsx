
'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { stories } from '@/lib/mock-data';
import StoryCard from './story-card';

export default function Stories() {
  return (
    <div className="mb-6">
       <h2 className="text-xl font-bold font-headline mb-4">Stories</h2>
      <Carousel
        opts={{
          align: 'start',
          dragFree: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-2">
          {stories.map((story) => (
            <CarouselItem key={story.id} className="basis-1/3 md:basis-1/4 lg:basis-1/5 pl-2 h-48 md:h-56">
              <StoryCard story={story} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </div>
  );
}
