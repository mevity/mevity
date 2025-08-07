
import { events } from '@/lib/mock-data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

export default function UpcomingEvents() {
  const upcoming = events.slice(0, 4);

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4 font-headline">Upcoming Events & Live Sessions</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {upcoming.map((event) => (
          <Card key={event.id} className="flex flex-col">
            <CardHeader className="p-0">
                <div className="relative aspect-video w-full">
                    <Image src={event.imageUrl} alt={event.title} layout="fill" className="object-cover rounded-t-lg" data-ai-hint={event.imageHint} />
                </div>
            </CardHeader>
            <CardContent className="flex-grow pt-4">
              <p className="text-sm font-semibold text-primary">{event.date}</p>
              <h3 className="font-bold text-lg mt-1">{event.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">Hosted by Dr. Evelyn Reed</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Attend</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </section>
  );
}
