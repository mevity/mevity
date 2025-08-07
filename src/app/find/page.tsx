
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

      <Tabs defaultValue="locations" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="locations">Locations</TabsTrigger>
          <TabsTrigger value="modalities">Modalities</TabsTrigger>
        </TabsList>
        <TabsContent value="locations">
            <LocationList />
        </TabsContent>
        <TabsContent value="modalities">
          <ModalityList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
