
'use client';

import { useEffect } from 'react';
import Head from 'next/head';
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
import PageContainer from '@/components/layout/page-container';

export default function PractitionersPage() {
  // In a real app, this would be fetched from Firestore, e.g.:
  // const modalities = await getDocs(collection(db, 'modalities'));
  const modalities = allModalities;

  const pageTitle = 'Explore All Wellness & Alternative Health Categories – Mevity';
  const pageDescription = 'Discover every wellness and alternative health category in one place. Browse our full directory to find the right practitioner for your health and wellbeing.';

  useEffect(() => {
    document.title = pageTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', pageDescription);
    } else {
      const newMeta = document.createElement('meta');
      newMeta.setAttribute('name', 'description');
      newMeta.setAttribute('content', pageDescription);
      document.head.appendChild(newMeta);
    }
  }, [pageTitle, pageDescription]);


  return (
    <>
    <Head>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
    </Head>
    <PageContainer>
      <div className="flex justify-between items-center mb-8">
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
    </PageContainer>
    </>
  );
}
