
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

export default function PractitionersPage() {
  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="flex justify-end">
        <Breadcrumb className="mb-4">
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
      <div className="flex items-center gap-4 mb-6">
        <h1 className="text-3xl font-bold font-headline">Find a Practitioner</h1>
        <CountrySelector />
      </div>
      <ModalityList />
    </div>
  );
}
