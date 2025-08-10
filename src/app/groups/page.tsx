
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { groups } from '@/lib/mock-data';
import { Users, Plus } from 'lucide-react';
import { useGroup } from '@/contexts/GroupContext';
import PageContainer from '@/components/layout/page-container';

export default function GroupsPage() {
  const { isMember, toggleJoin } = useGroup();

  return (
    <PageContainer>
      <h1 className="text-3xl font-bold mb-6 font-headline">Interest Groups</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <Card key={group.id} className="flex flex-col">
            <CardHeader className="p-0">
              <div className="relative h-32 w-full">
                <Image
                  src={group.coverImageUrl}
                  alt={`${group.name} cover`}
                  title={`${group.name} cover`}
                  fill
                  className="object-cover rounded-t-lg"
                  data-ai-hint={group.imageHint}
                />
              </div>
              <div className="p-6">
                <CardTitle>{group.name}</CardTitle>
                <div className="flex items-center text-sm text-muted-foreground mt-2">
                  <Users className="h-4 w-4 mr-2" />
                  {group.memberCount.toLocaleString()} members
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{group.description}</p>
            </CardContent>
            <div className="p-6 pt-0 flex items-center gap-2">
              <Link href={`/groups/${group.id}`} passHref className="flex-1">
                <Button className="w-full rounded-full">
                  View Group
                </Button>
              </Link>
              <Button onClick={() => toggleJoin(group.id)} variant={isMember(group.id) ? 'default' : 'outline'} className="rounded-full">
                {!isMember(group.id) && <Plus className="h-4 w-4" />}
                {isMember(group.id) ? 'Joined' : 'Join'}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </PageContainer>
  );
}
