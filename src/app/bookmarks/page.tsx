
'use client';

import { useBookmark } from '@/contexts/BookmarkContext';
import { posts as allPosts } from '@/lib/mock-data';
import PostCard from '@/components/post-card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import PageContainer from '@/components/layout/page-container';

export default function BookmarksPage() {
  const { bookmarkedPosts } = useBookmark();

  const bookmarkedPostDetails = allPosts.filter(p => bookmarkedPosts.includes(p.id));

  return (
    <PageContainer>
      <h1 className="text-3xl font-bold mb-6 font-headline">Your Saved Items</h1>

      {bookmarkedPosts.length === 0 ? (
        <div className="text-center text-muted-foreground py-16">
          <p>Posts you save will appear here.</p>
          <Link href="/feed">
            <Button className="mt-4">Find Posts to Save</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {bookmarkedPostDetails.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </PageContainer>
  );
}
