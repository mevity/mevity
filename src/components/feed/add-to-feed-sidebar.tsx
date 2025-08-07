
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { practitioners } from '@/lib/mock-data';
import { Plus, Info, ArrowRight } from 'lucide-react';
import { useFollow } from '@/contexts/FollowContext';

export default function AddToFeedSidebar() {
  const { followedPractitioners, toggleFollow, isFollowing } = useFollow();
  const recommendations = practitioners.slice(0, 3); // Show 3 recommendations

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg">Add to your feed</CardTitle>
        <Info className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent className="divide-y">
        {recommendations.map((p) => (
          <div key={p.id} className="flex items-start gap-4 py-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={p.avatarUrl} alt={p.name} />
              <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <Link href={`/practitioners/${p.username}`} className="font-semibold hover:underline">{p.name}</Link>
              <p className="text-sm text-muted-foreground">{p.specialty}</p>
              <Button
                variant="outline"
                size="sm"
                className="mt-2 rounded-full"
                onClick={() => toggleFollow(p.id)}
              >
                <Plus className="mr-1 h-4 w-4" />
                {isFollowing(p.id) ? 'Following' : 'Follow'}
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
      <CardFooter>
        <Link href="/discover" className="text-sm font-semibold text-primary hover:underline flex items-center">
          View all recommendations <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
