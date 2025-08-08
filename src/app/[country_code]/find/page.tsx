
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
        <ModalityList />
      </div>
    </div>
  );
}
