
import { cn } from '@/lib/utils';
import React from 'react';

type PageContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className={cn("container mx-auto p-5 md:p-8 lg:p-10 pt-16", className)}>
      {children}
    </div>
  );
}
