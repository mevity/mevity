
'use client';

import { posts } from '@/lib/mock-data';
import PostCard from '@/components/post-card';

export default function TrendingPosts() {
  const trending = posts.slice(0, 2);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 font-headline">Trending Posts</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        {trending.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
