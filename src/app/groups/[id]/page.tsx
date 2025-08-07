
'use client';

import { groups, posts } from '@/lib/mock-data';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import PostCard from '@/components/post-card';
import { Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGroup } from '@/contexts/GroupContext';

export default function GroupDetailPage() {
  const params = useParams();
  const group = groups.find((p) => p.id === params.id);
  const { isMember, toggleJoin } = useGroup();

  if (!group) {
    notFound();
  }

  // For demonstration, we'll show all posts in the group discussion
  const groupPosts = posts;

  return (
    <>
      <div className="relative h-48 md:h-64 w-full bg-muted -mx-6 md:-mx-8 -mt-6 md:-mt-8">
        <Image
          src={group.coverImageUrl}
          alt={`${group.name} cover image`}
          fill
          className="object-cover"
          data-ai-hint={group.imageHint}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 container mx-auto flex flex-col justify-end p-4 md:p-8">
            <h1 className="text-3xl md:text-5xl font-bold text-white font-headline">{group.name}</h1>
            <div className="flex items-center text-sm text-gray-200 mt-2">
              <Users className="h-4 w-4 mr-2" />
              {group.memberCount.toLocaleString()} members
            </div>
        </div>
      </div>
      <div className="container mx-auto p-6 md:p-8">
      <div className="py-8">
        <div className="flex justify-between items-center mb-6">
            <p className="text-muted-foreground max-w-prose">{group.description}</p>
            <Button onClick={() => toggleJoin(group.id)} variant={isMember(group.id) ? 'outline' : 'default'}>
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
              <p>Upcoming events will be shown here.</p>
            </div>
          </TabsContent>
          <TabsContent value="members" className="mt-6">
             <div className="text-center text-muted-foreground py-16">
              <p>Group members will be listed here.</p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
    </>
  );
}
