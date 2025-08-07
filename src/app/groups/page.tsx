import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { groups } from '@/lib/mock-data';
import { Users } from 'lucide-react';

export default function GroupsPage() {
  return (
    <div className="container mx-auto p-6 md:p-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">Interest Groups</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((group) => (
          <Card key={group.id} className="flex flex-col">
            <CardHeader className="p-0">
              <div className="relative h-32 w-full">
                <Image
                  src={group.coverImageUrl}
                  alt={`${group.name} cover`}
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
            <div className="p-6 pt-0">
              <Link href={`/groups/${group.id}`} passHref>
                <Button variant="outline" className="w-full">
                  View Group
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
