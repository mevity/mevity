
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { practitioners } from '@/lib/mock-data';
import { Plus } from 'lucide-react';
import { useFollow } from '@/contexts/FollowContext';
import { useParams } from 'next/navigation';

type SimilarPractitionersProps = {
  currentPractitionerId: string;
};

export default function SimilarPractitioners({ currentPractitionerId }: SimilarPractitionersProps) {
  const { toggleFollow, isFollowing } = useFollow();
  const params = useParams();
  const countryCode = params.country_code as string || 'us';
  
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
          <div key={p.id} className="flex items-start gap-4 py-4">
            <Avatar className="h-12 w-12 flex-shrink-0">
              <AvatarImage src={p.avatarUrl} alt={p.name} />
              <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start w-full">
              <div className="w-full">
                <Link href={`/${countryCode}/find/${p.username}`} className="font-semibold hover:underline block">{p.name}</Link>
                <p className="text-sm text-muted-foreground">{p.specialty}</p>
              </div>
              <Button
                variant={isFollowing(p.id) ? 'outline' : 'default'}
                size="sm"
                className="rounded-full mt-2"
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
