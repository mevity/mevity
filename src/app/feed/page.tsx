
import PostCard from '@/components/post-card';
import CreatePost from '@/components/create-post';
import { posts } from '@/lib/mock-data';
import Stories from '@/components/stories';

export default function FeedPage() {
  return (
    <div className="container mx-auto max-w-2xl py-8">
      <div className="space-y-6">
        <h1 className="text-3xl font-bold font-headline">Your Feed</h1>
        <Stories />
        <CreatePost />
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
