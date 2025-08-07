
'use client';

import { posts } from '@/lib/mock-data';
import PostCard from '@/components/post-card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function TrendingPosts() {
  const trending = [...posts, ...posts, ...posts];

  return (
    <section>
      <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full relative"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold font-headline">Trending Posts</h2>
          <div className="flex items-center gap-2">
            <CarouselPrevious className="relative top-auto left-auto -translate-y-0" />
            <CarouselNext className="relative top-auto right-auto -translate-y-0" />
          </div>
        </div>
        <CarouselContent className="-ml-4">
          {trending.map((post, index) => (
            <CarouselItem key={`${post.id}-${index}`} className="pl-4 basis-4/5 md:basis-1/2 lg:basis-1/3">
              <div className="p-1 h-full">
                <PostCard post={post} compact />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
