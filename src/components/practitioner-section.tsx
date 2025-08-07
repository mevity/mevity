import { practitioners } from '@/lib/mock-data';
import PractitionerCard from './practitioner-card';

export default function PractitionerSection() {
  const extendedPractitioners = [...practitioners, ...practitioners];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Practitioners Near You</h2>
        <div className="w-full overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_128px,_black_calc(100%-200px),transparent_100%)] scrolling-container">
          <div className="w-max">
            <ul className="flex items-center justify-center md:justify-start [&_li]:mx-4 scroll-animation">
              {extendedPractitioners.map((practitioner, index) => (
                <li key={`${practitioner.id}-${index}`}>
                  <PractitionerCard practitioner={practitioner} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
