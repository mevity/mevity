
'use client';

import ModalityList from '@/components/find/modality-list';
import CountrySelector from '@/components/find/country-selector';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { allModalities } from '@/lib/mock-data';

export default function PractitionersPage() {
  // In a real app, this would be fetched from Firestore, e.g.:
  // const modalities = await getDocs(collection(db, 'modalities'));
  const modalities = allModalities;

  return (
    <div className="container mx-auto px-6 md:px-8">
      <div className="flex justify-between items-center py-6 md:py-8">
        <div className="flex items-center gap-4">
          <h1 className="text-3xl font-bold font-headline">Find a Practitioner</h1>
          <CountrySelector />
        </div>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Find</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
      <div className="pb-6 md:pb-8">
        <ModalityList modalities={modalities} />
      </div>
    </div>
  );
}
