
'use client';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { groups } from "@/lib/mock-data";
import { useGroup } from "@/contexts/GroupContext";

export default function PopularGroups() {
    const popularGroups = groups.slice(0, 3);
    const { isMember, toggleJoin } = useGroup();

    return (
        <section>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold font-headline">Popular Groups</h2>
                <Link href="/groups" passHref>
                    <Button variant="ghost" className="group">Browse groups <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></Button>
                </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {popularGroups.map(group => (
                    <Card key={group.id} className="flex flex-col">
                        <CardHeader>
                            <h3 className="font-semibold text-lg">{group.name}</h3>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <div className="flex items-center text-sm text-muted-foreground">
                                <Users className="mr-2 h-4 w-4" />
                                {group.memberCount.toLocaleString()} members - 36 posts today
                            </div>
                        </CardContent>
                        <CardFooter>
                             <Button onClick={() => toggleJoin(group.id)} className="w-full">
                                {isMember(group.id) ? 'Joined' : 'Join'}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </section>
    )
}
