
'use client';

import { useFriend } from '@/contexts/FriendContext';
import { members as allMembers } from '@/lib/mock-data';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { UserPlus } from 'lucide-react';
import PageContainer from '@/components/layout/page-container';

export default function FriendsPage() {
  const { friends, addFriend, getFriendStatus } = useFriend();
  
  const friendDetails = allMembers.filter(m => friends.includes(m.id));

  return (
    <PageContainer>
      <h1 className="text-3xl font-bold mb-6 font-headline">Friends</h1>
      
      {friends.length === 0 ? (
        <div className="text-center text-muted-foreground py-16">
          <p>Members you are friends with will appear here.</p>
          <Link href="/discover">
            <Button className="mt-4">Find Friends</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {friendDetails.map((m) => (
                <Card key={m.id} className="flex flex-col p-4">
                <CardHeader className="items-center text-center">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src={m.avatarUrl} alt={m.name} />
                    <AvatarFallback>{m.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <CardTitle>{m.name}</CardTitle>
                  <CardDescription>@{m.username}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm text-center">
                    {m.bio}
                  </p>
                </CardContent>
                <div className="p-6 pt-0 flex items-center gap-2">
                   <Link href={`/user/${m.username}`} passHref className="flex-1">
                    <Button className="w-full rounded-full">View Profile</Button>
                  </Link>
                </div>
              </Card>
            ))}
        </div>
      )}
    </PageContainer>
  );
}
