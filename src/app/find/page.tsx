
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { practitioners } from '@/lib/mock-data';
import { Star, Plus } from 'lucide-react';
import { useFollow } from '@/contexts/FollowContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ModalityList from '@/components/find/modality-list';
import LocationList from '@/components/find/location-list';

export default function PractitionersPage() {
  const { isFollowing, toggleFollow } = useFollow();

  return (
    <div className="container mx-auto p-6 md:p-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">Find a Practitioner</h1>

      <Tabs defaultValue="practitioners" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="practitioners">Practitioners</TabsTrigger>
          <TabsTrigger value="modalities">Modalities</TabsTrigger>
          <TabsTrigger value="locations">Locations</TabsTrigger>
        </TabsList>
        <TabsContent value="practitioners">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {practitioners.map((p) => (
              <Card key={p.id} className="flex flex-col p-4">
                <CardHeader className="items-center text-center">
                  <Avatar className="h-24 w-24 mb-4">
                    <AvatarImage src={p.avatarUrl} alt={p.name} />
                    <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <CardTitle>{p.name}</CardTitle>
                  <CardDescription>{p.specialty}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground text-sm text-center">
                    {p.bio}
                  </p>
                  <div className="flex justify-center items-center gap-4 mt-4 text-sm">
                    <div className="text-center">
                      <p className="font-bold">{p.followers.toLocaleString()}</p>
                      <p className="text-muted-foreground">Followers</p>
                    </div>
                    <div className="text-center">
                      <div className="flex items-center justify-center font-bold">
                        {p.rating} <Star className="h-3 w-3 ml-1 fill-yellow-400 text-yellow-400" />
                      </div>
                      <p className="text-muted-foreground">Rating</p>
                    </div>
                  </div>
                </CardContent>
                <div className="p-6 pt-0 flex items-center gap-2">
                  <Link href={`/find/${p.username}`} passHref className="flex-1">
                    <Button className="w-full rounded-full">View Profile</Button>
                  </Link>
                  <Button
                    variant={isFollowing(p.id) ? 'default' : 'outline'}
                    onClick={() => toggleFollow(p.id)}
                    className="rounded-full"
                  >
                    {!isFollowing(p.id) && <Plus className="h-4 w-4" />}
                    {isFollowing(p.id) ? 'Following' : 'Follow'}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="modalities">
          <ModalityList />
        </TabsContent>
        <TabsContent value="locations">
            <LocationList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
