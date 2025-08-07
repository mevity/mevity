
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ModalityList from '@/components/find/modality-list';
import LocationList from '@/components/find/location-list';

export default function PractitionersPage() {
  return (
    <div className="container mx-auto p-6 md:p-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">Find a Practitioner</h1>

      <Tabs defaultValue="modalities" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="modalities">Modalities</TabsTrigger>
          <TabsTrigger value="locations">Locations</TabsTrigger>
        </TabsList>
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
