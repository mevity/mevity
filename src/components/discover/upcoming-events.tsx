
import { events } from '@/lib/mock-data';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

export default function UpcomingEvents() {
  const upcoming = [...events, ...events];

  return (
    <section>
      <Carousel
        opts={{
          align: 'start',
        }}
        className="w-full relative"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold font-headline">Upcoming Events & Live Sessions</h2>
          <div className="flex items-center gap-2">
            <CarouselPrevious className="relative top-auto left-auto -translate-y-0" />
            <CarouselNext className="relative top-auto right-auto -translate-y-0" />
          </div>
        </div>
        <CarouselContent className="-ml-4">
          {upcoming.map((event, index) => (
            <CarouselItem key={`${event.id}-${index}`} className="pl-4 basis-4/5 md:basis-1/2 lg:basis-1/4">
              <Card className="flex flex-col h-full">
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
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
