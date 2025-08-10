
import { cn } from '@/lib/utils';
import React from 'react';

type PageContainerProps = {
  children: React.ReactNode;
  className?: string;
};

export default function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className={cn("container mx-auto pt-5 px-5 pb-5 md:pt-8 md:px-8 md:pb-8 lg:pt-10 lg:px-10 lg:pb-10", className)}>
      {children}
    </div>
  );
}
