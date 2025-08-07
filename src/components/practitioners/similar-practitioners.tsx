'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { practitioners } from '@/lib/mock-data';
import { Plus } from 'lucide-react';
import { useFollow } from '@/contexts/FollowContext';

type SimilarPractitionersProps = {
  currentPractitionerId: string;
};

export default function SimilarPractitioners({ currentPractitionerId }: SimilarPractitionersProps) {
  const { toggleFollow, isFollowing } = useFollow();
  
  const recommendations = practitioners
    .filter(p => p.id !== currentPractitionerId)
    .slice(0, 4); 

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-headline">Similar practitioners</CardTitle>
      </CardHeader>
      <CardContent className="divide-y">
        {recommendations.map((p) => (
          <div key={p.id} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 py-4">
            <div className="flex items-center gap-4 flex-grow">
              <Avatar className="h-12 w-12 flex-shrink-0">
                <AvatarImage src={p.avatarUrl} alt={p.name} />
                <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="min-w-0">
                <Link href={`/practitioners/${p.username}`} className="font-semibold hover:underline truncate block">{p.name}</Link>
                <p className="text-sm text-muted-foreground truncate">{p.specialty}</p>
              </div>
            </div>
            <div className="w-full sm:w-auto flex-shrink-0">
              <Button
                  variant={isFollowing(p.id) ? 'outline' : 'default'}
                  size="sm"
                  className="rounded-full w-full sm:w-auto"
                  onClick={() => toggleFollow(p.id)}
              >
                  {!isFollowing(p.id) && <Plus className="mr-1 h-4 w-4" />}
                  {isFollowing(p.id) ? 'Following' : 'Follow'}
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
