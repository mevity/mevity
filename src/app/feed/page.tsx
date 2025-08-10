
import PostCard from '@/components/post-card';
import CreatePost from '@/components/create-post';
import { posts } from '@/lib/mock-data';
import Stories from '@/components/stories';
import AddToFeedSidebar from '@/components/feed/add-to-feed-sidebar';

export default function FeedPage() {
  return (
    <div className="container mx-auto p-5 md:p-8 lg:p-10">
        <div className="h-16" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
                 <h1 className="text-3xl font-bold font-headline">Your Feed</h1>
                <Stories />
                <CreatePost />
                {posts.map((post) => (
                <PostCard key={post.id} post={post} />
                ))}
            </div>
            <aside className="hidden md:block space-y-6">
                <AddToFeedSidebar />
            </aside>
        </div>
    </div>
  );
}
