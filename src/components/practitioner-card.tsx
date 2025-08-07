
import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Practitioner } from '@/lib/mock-data';

interface PractitionerCardProps {
  practitioner: Practitioner;
}

export default function PractitionerCard({ practitioner }: PractitionerCardProps) {
  return (
    <Link href={`/practitioners/${practitioner.id}`} passHref>
      <Card className="relative w-[250px] h-[350px] overflow-hidden rounded-xl group">
        <Image
          src={practitioner.avatarUrl}
          alt={practitioner.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <CardContent className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <h3 className="text-2xl font-bold">{practitioner.name}</h3>
          <div className="flex flex-wrap gap-2 mt-2">
            <Badge variant="outline" className="bg-white/20 border-none text-white">{practitioner.specialty}</Badge>
            <Badge variant="outline" className="bg-white/20 border-none text-white">+2 more</Badge>
          </div>
          <Button className="w-full mt-4 bg-primary hover:bg-primary/90">View Profile</Button>
        </CardContent>
      </Card>
    </Link>
  );
}
