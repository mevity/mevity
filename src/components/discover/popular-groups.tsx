
'use client';

import { groups } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from '@/components/ui/card';
import { Users, Newspaper, Plus } from 'lucide-react';
import Image from 'next/image';
import { useGroup } from '@/contexts/GroupContext';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function PopularGroups() {
  const { isMember, toggleJoin } = useGroup();

  return (
    <section>
      <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full relative"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold font-headline">Popular Groups</h2>
          <div className="flex items-center gap-2">
            <CarouselPrevious className="relative top-auto left-auto -translate-y-0" />
            <CarouselNext className="relative top-auto right-auto -translate-y-0" />
          </div>
        </div>
        <CarouselContent className="-ml-4">
          {groups.map((group) => (
            <CarouselItem key={group.id} className="pl-4 basis-4/5 md:basis-1/2 lg:basis-1/3">
              <Card className="flex flex-col h-full">
                <CardHeader>
                    <div className="relative h-32 w-full">
                        <Image src={group.coverImageUrl} alt={group.name} fill className="object-cover rounded-t-lg" data-ai-hint={group.imageHint}/>
                    </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardTitle className="mb-2 text-lg">{group.name}</CardTitle>
                  <CardDescription className="text-sm line-clamp-2">{group.description}</CardDescription>
                  <div className="flex items-center text-sm text-muted-foreground mt-3 gap-4">
                    <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1.5" /> {group.memberCount.toLocaleString()} members
                    </div>
                    <div className="flex items-center">
                        <Newspaper className="h-4 w-4 mr-1.5" /> 120 new posts
                    </div>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button onClick={() => toggleJoin(group.id)} className="w-full rounded-full">
                    {!isMember(group.id) && <Plus className="h-4 w-4" />}
                    {isMember(group.id) ? 'Joined' : 'Join Group'}
                  </Button>
                </CardFooter>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
