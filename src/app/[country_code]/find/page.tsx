
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ModalityList from '@/components/find/modality-list';
import LocationList from '@/components/find/location-list';
import { useSearchParams, useParams } from 'next/navigation';

export default function PractitionersPage() {
  const searchParams = useSearchParams();
  const params = useParams();
  const defaultTab = searchParams.get('tab') || 'modalities';
  const countryCode = params.country_code as string || 'us';

  return (
    <div className="container mx-auto p-6 md:p-8">
      <h1 className="text-3xl font-bold mb-6 font-headline">Find a Practitioner</h1>

      <Tabs defaultValue={defaultTab} className="w-full">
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
