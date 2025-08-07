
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
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold font-headline">Trending Posts</h2>
      </div>
      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full relative"
      >
        <CarouselContent className="-ml-4">
          {trending.map((post, index) => (
            <CarouselItem key={`${post.id}-${index}`} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <div className="p-1">
                <PostCard post={post} />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-2 top-1/2 -translate-y-1/2 hidden md:flex" />
        <CarouselNext className="absolute right-2 top-1/2 -translate-y-1/2 hidden md:flex" />
      </Carousel>
    </section>
  );
}
