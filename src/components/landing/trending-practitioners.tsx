
'use client'
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { practitioners } from "@/lib/mock-data";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export default function TrendingPractitioners() {
    const trending = practitioners.slice(0, 6);

    return (
        <section>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold font-headline">Trending Practitioners</h2>
                <Link href="/us/find" passHref>
                    <Button variant="ghost" className="group">6 results <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></Button>
                </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {trending.map(p => (
                    <Card key={p.id}>
                        <CardContent className="p-4 flex flex-col justify-between h-full">
                            <div className="flex items-center gap-4">
                                <Avatar className="h-12 w-12 flex-shrink-0">
                                    <AvatarImage src={p.avatarUrl} alt={p.name} />
                                    <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-grow">
                                     <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-semibold">{p.name}</p>
                                            <p className="text-sm text-muted-foreground">{p.singularSpecialty}</p>
                                        </div>
                                        <div className="flex items-center gap-1 text-sm font-bold">
                                            <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                            {p.rating}
                                        </div>
                                    </div>
                                </div>
                            </div>
                             <div className="flex items-center justify-between mt-2">
                                <p className="text-sm text-muted-foreground">Online, In-person</p>
                                <Link href={`/p/${p.username}`} passHref>
                                    <Button variant="secondary" size="sm">View</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    )
}
