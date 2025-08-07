
'use client';

import { posts } from '@/lib/mock-data';
import PostCard from '@/components/post-card';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function TrendingPosts() {
  // Using more posts to demonstrate scrolling
  const trending = [...posts, ...posts]; 

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 font-headline">Trending Posts</h2>
      <ScrollArea className="h-[700px] w-full pr-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {trending.map((post, index) => (
            <PostCard key={`${post.id}-${index}`} post={post} />
          ))}
        </div>
      </ScrollArea>
    </section>
  );
}
