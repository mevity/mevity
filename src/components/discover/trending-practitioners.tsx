
'use client';

import { practitioners } from '@/lib/mock-data';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useFollow } from '@/contexts/FollowContext';

export default function TrendingPractitioners() {
  const { isFollowing, toggleFollow } = useFollow();
  const trending = practitioners.slice(0, 12);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 font-headline">Trending Practitioners</h2>
      <div className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-4">
        {trending.map((p) => (
          <Card key={p.id} className="text-center p-4">
            <CardContent className="flex flex-col items-center gap-3">
              <Link href={`/practitioners/${p.id}`} passHref>
                <Avatar className="h-20 w-20 mb-2">
                  <AvatarImage src={p.avatarUrl} alt={p.name} />
                  <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </Link>
              <Link href={`/practitioners/${p.id}`} passHref>
                <h3 className="font-semibold text-sm leading-tight hover:underline">{p.name}</h3>
              </Link>
              <p className="text-xs text-muted-foreground truncate w-full">{p.specialty}</p>
              <p className="text-xs font-bold">{p.followers.toLocaleString()} Followers</p>
              <Button
                size="sm"
                className="w-full mt-2"
                variant={isFollowing(p.id) ? 'outline' : 'default'}
                onClick={() => toggleFollow(p.id)}
              >
                {isFollowing(p.id) ? 'Following' : 'Follow'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
