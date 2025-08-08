
'use client';

import ModalityList from '@/components/find/modality-list';
import CountrySelector from '@/components/find/country-selector';

export default function PractitionersPage() {
  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold font-headline">Find a Practitioner</h1>
        <CountrySelector />
      </div>
      <ModalityList />
    </div>
  );
}
