import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Practitioner } from '@/lib/mock-data';

interface PractitionerCardProps {
  practitioner: Practitioner;
}

export default function PractitionerCard({ practitioner }: PractitionerCardProps) {
  return (
    <Link href={`/practitioners/${practitioner.id}`} passHref>
      <Card className="w-[220px] h-full flex flex-col items-center justify-center text-center p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
        <Avatar className="h-24 w-24 mb-4">
          <AvatarImage src={practitioner.avatarUrl} alt={practitioner.name} />
          <AvatarFallback>{practitioner.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardContent className="p-0">
          <p className="font-bold">{practitioner.name}</p>
          <p className="text-sm text-muted-foreground">{practitioner.specialty}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
