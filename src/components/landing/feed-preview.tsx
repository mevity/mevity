
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const feedItems = [
    {
        name: "Ava Lee",
        specialty: "Acupuncturist",
        title: "3 acupressure points to help with tension headaches.",
        action: "Read tips",
        href: "#"
    },
    {
        name: "Ethan Wang",
        specialty: "Yoga Instructor",
        title: "Live vinyasa flow tonight – all levels welcome.",
        action: "Join live",
        href: "#"
    },
    {
        name: "Leo Martin",
        specialty: "Nutritionist",
        title: "What to eat for steady energy through the afternoon.",
        action: "View guide",
        href: "#"
    }
]

export default function FeedPreview() {
    return (
        <section>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold font-headline">Your Feed Preview</h2>
                <Link href="/feed" passHref>
                    <Button variant="ghost" className="group">Open full feed <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></Button>
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {feedItems.map(item => (
                    <Card key={item.name} className="flex flex-col">
                        <CardContent className="p-6 flex flex-col flex-grow">
                            <p className="font-semibold">{item.name}</p>
                            <p className="text-sm text-muted-foreground mb-4">{item.specialty}</p>
                            <p className="flex-grow">{item.title}</p>
                            <Link href={item.href} passHref>
                                <Button variant="secondary" className="mt-4 w-full">{item.action}</Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
