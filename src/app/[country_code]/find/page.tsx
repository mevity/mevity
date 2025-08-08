
'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ModalityList from '@/components/find/modality-list';
import LocationList from '@/components/find/location-list';
import { useSearchParams, useParams } from 'next/navigation';
import CountrySelector from '@/components/find/country-selector';

export default function PractitionersPage() {
  const searchParams = useSearchParams();
  const params = useParams();
  const defaultTab = searchParams.get('tab') || 'modalities';
  const countryCode = params.country_code as string || 'us';

  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold font-headline">Find a Practitioner</h1>
        <CountrySelector />
      </div>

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
