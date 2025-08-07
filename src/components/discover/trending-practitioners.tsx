
'use client';

import { practitioners } from '@/lib/mock-data';
import Link from 'next/link';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useFollow } from '@/contexts/FollowContext';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { Plus } from 'lucide-react';

export default function TrendingPractitioners() {
  const { isFollowing, toggleFollow } = useFollow();
  const trending = [...practitioners, ...practitioners];

  return (
    <section>
       <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full relative"
      >
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold font-headline">Trending Practitioners</h2>
            <div className="flex items-center gap-2">
                <CarouselPrevious className="relative top-auto left-auto -translate-y-0" />
                <CarouselNext className="relative top-auto right-auto -translate-y-0" />
            </div>
        </div>
        <CarouselContent className="-ml-4">
            {trending.map((p, index) => (
            <CarouselItem key={`${p.id}-${index}`} className="pl-4 basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5">
                <Card className="text-center p-4 h-full">
                    <CardContent className="flex flex-col items-center gap-3 justify-between h-full p-0">
                    <Link href={`/practitioners/${p.username}`} passHref>
                        <Avatar className="h-20 w-20 mb-2">
                        <AvatarImage src={p.avatarUrl} alt={p.name} />
                        <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                    </Link>
                    <Link href={`/practitioners/${p.username}`} passHref>
                        <h3 className="font-semibold text-sm leading-tight hover:underline">{p.name}</h3>
                    </Link>
                    <p className="text-xs text-muted-foreground truncate w-full">{p.specialty}</p>
                    <p className="text-xs font-bold">{p.followers.toLocaleString()} Followers</p>
                    <Button
                        size="sm"
                        className="w-full mt-2 rounded-full"
                        variant={isFollowing(p.id) ? 'outline' : 'default'}
                        onClick={() => toggleFollow(p.id)}
                    >
                        {!isFollowing(p.id) && <Plus className="h-4 w-4" />}
                        {isFollowing(p.id) ? 'Following' : 'Follow'}
                    </Button>
                    </CardContent>
                </Card>
            </CarouselItem>
            ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
