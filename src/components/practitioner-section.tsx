
'use client';

import { practitioners } from '@/lib/mock-data';
import PractitionerCard from './practitioner-card';

export default function PractitionerSection() {
  const extendedPractitioners = [...practitioners, ...practitioners];

  return (
    <section className="py-16 md:py-24 bg-background">
      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, white 20%, white 80%, transparent)',
        }}
      >
        <div className="flex min-w-max animate-scroll gap-4 py-4">
          {extendedPractitioners.map((practitioner, index) => (
            <PractitionerCard key={`${practitioner.id}-${index}`} practitioner={practitioner} />
          ))}
        </div>
      </div>
    </section>
  );
}
