
'use client';

import Link from 'next/link';
import { Card, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import type { Member } from '@/lib/mock-data';
import { Skeleton } from './ui/skeleton';

type MemberCardProps = {
  member: Member;
};

export default function MemberCard({ member }: MemberCardProps) {
  return (
    <Card key={member.id} className="flex flex-col p-6 items-center text-center">
      <div className="flex flex-col items-center text-center">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarImage src={member.avatarUrl} alt={member.name} />
          <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardTitle>{member.name}</CardTitle>
        <CardDescription>@{member.username}</CardDescription>
      </div>
      <div className="flex-grow my-4">
        <p className="text-muted-foreground text-sm text-center">
          {member.bio}
        </p>
      </div>
      <div className="w-full">
        <Link href={`/user/${member.username}`} passHref className="flex-1">
          <Button className="w-full">View Profile</Button>
        </Link>
      </div>
    </Card>
  );
}

MemberCard.Skeleton = function MemberCardSkeleton() {
  return (
    <Card className="flex flex-col p-6 items-center text-center">
       <Skeleton className="h-24 w-24 rounded-full mb-4" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2 mt-2" />
      <div className="flex-grow my-4 space-y-2">
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
      </div>
      <div className="w-full">
        <Skeleton className="h-10 w-full" />
      </div>
    </Card>
  );
};
