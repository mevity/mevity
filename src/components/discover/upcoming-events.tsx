
import { Card, CardContent, CardHeader } from '@/components/ui/card';

export default function UpcomingEvents() {

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold font-headline">Upcoming Events & Live Sessions</h2>
      </div>
      <Card className="flex flex-col h-full items-center justify-center py-16 bg-muted/50">
        <CardHeader>
        </CardHeader>
        <CardContent className="flex-grow pt-4 text-center text-muted-foreground">
            <p>Events are coming soon!</p>
        </CardContent>
      </Card>
    </section>
  );
}
