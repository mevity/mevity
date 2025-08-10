
'use client';

import { cn } from '@/lib/utils';
import Link from 'next/link';

interface Section<T> {
  heading: string;
  items: T[];
}

interface MasonryGridProps<T extends { name: string; slug: string }> {
  sections: Section<T>[];
  countryCode?: string;
  basePath: 'find' | 'health-topics';
  className?: string;
  sectionClassName?: string;
  headingClassName?: string;
  listClassName?: string;
}

export default function MasonryGrid<T extends { name: string; slug: string }>({
  sections,
  countryCode,
  basePath,
  className,
  sectionClassName,
  headingClassName,
  listClassName,
}: MasonryGridProps<T>) {

  const getHref = (itemSlug: string) => {
    if (basePath === 'health-topics') {
      return `/health-topics/${itemSlug}`;
    }
    return `/${countryCode || 'us'}/find/${itemSlug}`;
  };

  return (
    <div
      className={cn(
        "gap-x-8",
        "columns-1 md:columns-2 lg:columns-3",
        className
      )}
    >
      {sections.map((section, sectionIndex) => (
        <div key={sectionIndex} className={cn("section mb-6 break-inside-avoid", sectionClassName)}>
          <h3 className={cn("text-lg font-bold font-headline mb-3 text-card-foreground", headingClassName)}>
            {section.heading}
          </h3>
          <ul className={cn("space-y-0", listClassName)}>
            {section.items.map((item, itemIndex) => (
              <li key={itemIndex} className="border-b border-border">
                <Link href={getHref(item.slug)} className="block py-2 text-muted-foreground transition-colors duration-300 hover:text-card-foreground">
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
