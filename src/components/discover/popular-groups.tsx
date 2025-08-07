
'use client';

import { groups } from '@/lib/mock-data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardFooter, CardContent } from '@/components/ui/card';
import { Users, Newspaper } from 'lucide-react';
import Image from 'next/image';
import { useGroup } from '@/contexts/GroupContext';

export default function PopularGroups() {
  const popular = groups.slice(0, 6);
  const { isMember, toggleJoin } = useGroup();

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 font-headline">Popular Groups</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {popular.map((group) => (
          <Card key={group.id} className="flex flex-col">
            <CardHeader>
                <div className="relative h-32 w-full">
                    <Image src={group.coverImageUrl} alt={group.name} layout="fill" className="object-cover rounded-t-lg" data-ai-hint={group.imageHint}/>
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
              <Button onClick={() => toggleJoin(group.id)} className="w-full">
                {isMember(group.id) ? 'Joined' : 'Join Group'}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
