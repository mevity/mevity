
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Practitioner } from '@/lib/mock-data';
import Link from 'next/link';

type PractitionerCardProps = {
  practitioner: Practitioner;
};

export default function PractitionerCard({ practitioner }: PractitionerCardProps) {
  const displayedSpecialties = practitioner.specialties.slice(0, 2);
  const remainingSpecialties = practitioner.specialties.length - displayedSpecialties.length;

  return (
    <div className="relative h-[400px] w-[280px] flex-shrink-0 overflow-hidden rounded-xl shadow-lg">
      <Image
        src={practitioner.avatarUrl}
        alt={practitioner.name}
        layout="fill"
        objectFit="cover"
        className="transition-transform duration-300 ease-in-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-0 flex flex-col justify-end p-6 text-white">
        <h3 className="text-3xl font-bold">{practitioner.name}</h3>
        <div className="mt-2 flex flex-wrap gap-2">
          {displayedSpecialties.map((specialty) => (
            <Badge key={specialty} variant="secondary" className="bg-white/20 text-white border-none backdrop-blur-sm">
              {specialty}
            </Badge>
          ))}
          {remainingSpecialties > 0 && (
            <Badge variant="secondary" className="bg-white/20 text-white border-none backdrop-blur-sm">
              +{remainingSpecialties} more
            </Badge>
          )}
        </div>
        <Link href={`/practitioners/${practitioner.id}`} passHref className="mt-6">
          <Button className="w-full bg-primary/80 border-primary/90 border hover:bg-primary text-primary-foreground">
            View Profile
          </Button>
        </Link>
      </div>
    </div>
  );
}
