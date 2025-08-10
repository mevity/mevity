
'use client';

import { groups, posts } from '@/lib/mock-data';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PostCard from '@/components/post-card';
import { Users, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGroup } from '@/contexts/GroupContext';
import PageContainer from '@/components/layout/page-container';

export default function GroupDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const group = groups.find((p) => p.id === id);
  const { isMember, toggleJoin } = useGroup();

  if (!group) {
    notFound();
  }

  // For demonstration, we'll show all posts in the group discussion
  const groupPosts = posts;

  return (
    <PageContainer>
      <div className="relative h-48 md:h-64 w-full bg-muted">
        <Image
          src={group.coverImageUrl}
          alt={`${group.name} cover image`}
          title={`${group.name} cover image`}
          fill
          className="object-cover rounded-lg"
          data-ai-hint={group.imageHint}
        />
        <div className="absolute inset-0 bg-black/40 rounded-lg" />
        <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-8">
            <h1 className="text-3xl md:text-5xl font-bold text-white font-headline">{group.name}</h1>
            <div className="flex items-center text-sm text-gray-200 mt-2">
              <Users className="h-4 w-4 mr-2" />
              {group.memberCount.toLocaleString()} members
            </div>
        </div>
      </div>
      <div className="py-8">
        <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground max-w-prose">{group.description}</p>
            <Button onClick={() => toggleJoin(group.id)} variant={isMember(group.id) ? 'outline' : 'default'} className="rounded-full">
              {!isMember(group.id) && <Plus className="h-4 w-4" />}
              {isMember(group.id) ? 'Leave Group' : 'Join Group'}
            </Button>
        </div>

        <Tabs defaultValue="discussion" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="discussion">Discussion</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="members">Members</TabsTrigger>
          </TabsList>
          <TabsContent value="discussion" className="mt-6">
            <div className="space-y-6 max-w-2xl mx-auto">
              {groupPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="events" className="mt-6">
            <div className="text-center text-muted-foreground py-16">
              <p>Events are coming soon!</p>
            </div>
          </TabsContent>
          <TabsContent value="members" className="mt-6">
             <div className="text-center text-muted-foreground py-16">
              <p>Group members will be listed here.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </PageContainer>
  );
}
