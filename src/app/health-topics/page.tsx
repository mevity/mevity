
'use client';

import ModalityList from '@/components/find/modality-list';
import { allModalities } from '@/lib/mock-data';

export default function HealthTopicsPage() {
  const modalities = allModalities;

  return (
    <div className="container mx-auto p-5 md:p-8 lg:p-10">
      <div className="pb-6 md:pb-8">
        <ModalityList modalities={modalities} />
      </div>
    </div>
  );
}
