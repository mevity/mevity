
'use client';

import { useFollow } from '@/contexts/FollowContext';
import { practitioners as allPractitioners, posts as allPosts } from '@/lib/mock-data';
import Link from 'next/link';
import PostCard from '@/components/post-card';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star } from 'lucide-react';

export default function FollowingPage() {
  const { followedPractitioners, isFollowing, toggleFollow } = useFollow();
  
  const followedPractitionerDetails = allPractitioners.filter(p => followedPractitioners.includes(p.id));
  const followedPosts = allPosts.filter(post => post.author.practitionerId && followedPractitioners.includes(post.author.practitionerId));

  return (
    <div className="container mx-auto p-6 md:p-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">Following</h1>
      
      {followedPractitioners.length === 0 ? (
        <div className="text-center text-muted-foreground py-16">
          <p>Once you follow a practitioner, their latest posts will appear here.</p>
          <Link href="/practitioners">
            <Button className="mt-4">Find Practitioners to Follow</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-2xl font-semibold font-headline">Latest Posts</h2>
            {followedPosts.length > 0 ? (
                followedPosts.map(post => <PostCard key={post.id} post={post} />)
            ) : (
                <p className="text-muted-foreground">No posts from the practitioners you follow yet.</p>
            )}
          </div>

          <div className="space-y-6 lg:col-span-1">
            <h2 className="text-2xl font-semibold font-headline">Followed Practitioners</h2>
            <div className="space-y-4">
              {followedPractitionerDetails.map((p) => (
                 <Card key={p.id} className="flex flex-col p-4">
                 <CardHeader className="items-center text-center">
                   <Avatar className="h-24 w-24 mb-4">
                     <AvatarImage src={p.avatarUrl} alt={p.name} />
                     <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                   </Avatar>
                   <CardTitle>{p.name}</CardTitle>
                   <CardDescription>{p.specialty}</CardDescription>
                 </CardHeader>
                 <CardContent className="flex-grow">
                   <div className="flex justify-center items-center gap-4 mt-4 text-sm">
                     <div className="text-center">
                       <p className="font-bold">{p.followers.toLocaleString()}</p>
                       <p className="text-muted-foreground">Followers</p>
                     </div>
                     <div className="text-center">
                       <div className="flex items-center justify-center font-bold">
                         {p.rating} <Star className="h-3 w-3 ml-1 fill-yellow-400 text-yellow-400" />
                       </div>
                       <p className="text-muted-foreground">Rating</p>
                     </div>
                   </div>
                 </CardContent>
                 <div className="p-6 pt-0 flex items-center gap-2">
                    <Link href={`/practitioners/${p.id}`} passHref className="flex-1">
                     <Button className="w-full">View Profile</Button>
                   </Link>
                   <Button
                     variant={isFollowing(p.id) ? 'default' : 'outline'}
                     onClick={() => toggleFollow(p.id)}
                   >
                     {isFollowing(p.id) ? 'Following' : 'Follow'}
                   </Button>
                 </div>
               </Card>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
