'use client';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Users, Star } from "lucide-react";
import { groups, users } from "@/lib/mock-data";
import { useGroup } from "@/contexts/GroupContext";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

export default function PopularGroups() {
    const popularGroups = groups.slice(0, 3);
    const { isMember, toggleJoin } = useGroup();

    const groupMembers = users.slice(0, 4);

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
                             <div className="flex items-center">
                                <div className="flex -space-x-4 overflow-hidden">
                                    {groupMembers.map((user) => (
                                        <Avatar key={user.id} className="inline-block h-8 w-8 rounded-full ring-2 ring-background">
                                            <AvatarImage src={user.avatarUrl} alt={user.name} />
                                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                        </Avatar>
                                    ))}
                                </div>
                                <div className="ml-4 flex flex-col">
                                    <div className="flex items-center">
                                        {Array(5).fill(0).map((_, i) => (
                                            <Star key={i} className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                                        ))}
                                    </div>
                                    <p className="text-sm font-normal text-muted-foreground">{group.memberCount.toLocaleString()}+ Members Joined</p>
                                </div>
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
