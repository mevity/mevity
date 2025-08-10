
'use client';

import Link from 'next/link';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Star, Plus } from 'lucide-react';
import { useFollow } from '@/contexts/FollowContext';
import type { Practitioner } from '@/lib/mock-data';
import { Skeleton } from './ui/skeleton';

type PractitionerCardProps = {
  practitioner: Practitioner;
};

export default function PractitionerCard({ practitioner }: PractitionerCardProps) {
  const { isFollowing, toggleFollow } = useFollow();

  return (
    <Card className="flex flex-col p-5 md:p-6 items-center text-center">
      <div className="flex flex-col items-center text-center">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarImage src={practitioner.avatarUrl} alt={practitioner.name} />
          <AvatarFallback>{practitioner.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardTitle>{practitioner.name}</CardTitle>
        <CardDescription>{practitioner.singularSpecialty}</CardDescription>
      </div>
      <div className="flex-grow flex items-center justify-center">
        <div className="flex justify-center items-center gap-4 my-4 text-sm">
          <div className="text-center">
            <p className="font-bold">{practitioner.followers.toLocaleString()}</p>
            <p className="text-muted-foreground">Followers</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center font-bold">
              {practitioner.rating} <Star className="h-3 w-3 ml-1 fill-yellow-400 text-yellow-400" />
            </div>
            <p className="text-muted-foreground">Rating</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center sm:justify-center gap-2 w-full">
        <Link href={`/p/${practitioner.username}`} passHref className="w-full sm:w-auto">
          <Button className="w-full sm:w-auto">View Profile</Button>
        </Link>
        <Button
          variant={isFollowing(practitioner.id) ? 'outline' : 'default'}
          onClick={() => toggleFollow(practitioner.id)}
          className="w-full sm:w-auto"
        >
          {!isFollowing(practitioner.id) && <Plus className="h-4 w-4" />}
          {isFollowing(practitioner.id) ? 'Unfollow' : 'Follow'}
        </Button>
      </div>
    </Card>
  );
}

PractitionerCard.Skeleton = function PractitionerCardSkeleton() {
  return (
    <Card className="flex flex-col p-5 md:p-6 items-center">
      <div className="flex flex-col items-center text-center">
        <Skeleton className="h-24 w-24 rounded-full mb-4" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2 mt-1" />
      </div>
      <div className="flex-grow flex items-center justify-center">
        <div className="flex justify-center items-center gap-4 my-4">
          <div className="text-center space-y-1">
            <Skeleton className="h-5 w-12" />
            <Skeleton className="h-4 w-16" />
          </div>
          <div className="text-center space-y-1">
            <Skeleton className="h-5 w-12" />
            <Skeleton className="h-4 w-12" />
          </div>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row items-center sm:justify-center gap-2 w-full">
        <Skeleton className="h-10 w-full sm:w-28" />
        <Skeleton className="h-10 w-full sm:w-28" />
      </div>
    </Card>
  );
};
