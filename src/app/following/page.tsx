
'use client';

import { useFollow } from '@/contexts/FollowContext';
import { practitioners as allPractitioners } from '@/lib/mock-data';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import PageContainer from '@/components/layout/page-container';
import PractitionerCard from '@/components/practitioner-card';

export default function FollowingPage() {
  const { followedPractitioners } = useFollow();
  
  const followedPractitionerDetails = allPractitioners.filter(p => followedPractitioners.includes(p.id));

  return (
    <PageContainer>
      <h1 className="text-3xl font-bold mb-6 font-headline">Following</h1>
      
      {followedPractitioners.length === 0 ? (
        <div className="text-center text-muted-foreground py-16">
          <p>Practitioners you follow will appear here.</p>
          <Link href="/us/find">
            <Button className="mt-4">Find Practitioners to Follow</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {followedPractitionerDetails.map((p) => (
                <PractitionerCard key={p.id} practitioner={p} />
            ))}
        </div>
      )}
    </PageContainer>
  );
}
