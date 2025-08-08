
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { events } from "@/lib/mock-data";

const upcomingEvents = [
    {
        title: "Live Breathwork Session",
        practitioner: "Ethan Wang",
        details: "Thu 7:00 PM · 120 going",
    },
    {
        title: "Intro to Acupuncture",
        practitioner: "Ava Lee",
        details: "Fri 5:30 PM · 86 going",
    },
    {
        title: "Nutrition for Energy",
        practitioner: "Leo Martin",
        details: "Sat 10:00 AM · 142 going",
    }
]

export default function UpcomingEvents() {
    return (
        <section>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold font-headline">Upcoming Events & Courses</h2>
                <Link href="/discover" passHref>
                    <Button variant="ghost" className="group">See all events <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></Button>
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {upcomingEvents.map(event => (
                    <Card key={event.title} className="flex flex-col">
                        <CardContent className="p-6 flex flex-col flex-grow">
                            <div>
                                <h3 className="font-semibold text-lg">{event.title}</h3>
                                <p className="text-muted-foreground mt-1">{event.practitioner} · {event.details}</p>
                            </div>
                            <div className="flex-grow"></div>
                            <div className="flex items-center gap-2 mt-4">
                                <Button variant="secondary" className="w-full">Remind me</Button>
                                <Button className="w-full">Join</Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
