
'use client';

import { useBookmark } from '@/contexts/BookmarkContext';
import { posts as allPosts } from '@/lib/mock-data';
import PostCard from '@/components/post-card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function BookmarksPage() {
  const { bookmarkedPosts } = useBookmark();

  const bookmarkedPostDetails = allPosts.filter(p => bookmarkedPosts.includes(p.id));

  return (
    <div className="container mx-auto p-5 md:p-8 lg:p-10">
      <div className="h-16" />
      <h1 className="text-3xl font-bold mb-6 font-headline">Your Saved Items</h1>

      {bookmarkedPosts.length === 0 ? (
        <div className="text-center text-muted-foreground py-16">
          <p>Posts you save will appear here.</p>
          <Link href="/feed">
            <Button className="mt-4">Find Posts to Save</Button>
          </Link>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-6">
          {bookmarkedPostDetails.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
