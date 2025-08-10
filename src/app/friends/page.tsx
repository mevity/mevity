
'use client';

import { useFriend } from '@/contexts/FriendContext';
import { members as allMembers } from '@/lib/mock-data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import PageContainer from '@/components/layout/page-container';
import MemberCard from '@/components/member-card';

export default function FriendsPage() {
  const { friends } = useFriend();
  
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
                <MemberCard key={m.id} member={m} />
            ))}
        </div>
      )}
    </PageContainer>
  );
}
