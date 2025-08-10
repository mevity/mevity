
'use client';

import { useEffect, useCallback } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface Section<T> {
  heading: string;
  items: T[];
}

interface MasonryGridProps<T> {
  sections: Section<T>[];
  renderItem: (item: T) => React.ReactNode;
  gridId?: string;
  className?: string;
  sectionClassName?: string;
  headingClassName?: string;
  listClassName?: string;
}

export default function MasonryGrid<T>({
  sections,
  renderItem,
  gridId = 'masonryGrid',
  className,
  sectionClassName,
  headingClassName,
  listClassName,
}: MasonryGridProps<T>) {

  const balanceGrid = useCallback(async ({
    maxShortfallLines = 3,
    lineHeightPx = 24,
    measureId = 'measureBin'
  } = {}) => {
    const grid = document.getElementById(gridId);
    if (!grid) return;

    let bin = document.getElementById(measureId);
    if (!bin) {
      bin = document.createElement('div');
      bin.id = measureId;
      bin.className = "absolute -left-[9999px] top-0 invisible pointer-events-none";
      bin.setAttribute('aria-hidden', 'true');
      document.body.appendChild(bin);
    }
    
    const getColumnCount = () => {
        if (typeof window === 'undefined') return 3;
        if (window.innerWidth <= 768) return 1;
        if (window.innerWidth <= 1024) return 2;
        return 3;
    };
    const cols = getColumnCount();

    // Temporarily render sections into the hidden bin to measure height
    const tempContainer = document.createElement('div');
    for (const section of sections) {
      const sectionEl = document.createElement('div');
      sectionEl.className = cn("section mb-6 break-inside-avoid", sectionClassName);
      
      const headingEl = document.createElement('h3');
      headingEl.className = cn("text-lg font-bold font-headline mb-3 text-card-foreground", headingClassName);
      headingEl.textContent = section.heading;
      
      const listEl = document.createElement('ul');
      listEl.className = cn("space-y-0", listClassName);
      
      sectionEl.appendChild(headingEl);
      sectionEl.appendChild(listEl);
      tempContainer.appendChild(sectionEl);
    }
    bin.appendChild(tempContainer);
    
    if (document.fonts && document.fonts.status !== 'loaded') {
        try { await document.fonts.ready; } catch {}
    }

    const gridRect = grid.getBoundingClientRect();
    const styles = getComputedStyle(grid);
    const gap = parseFloat(styles.columnGap || styles.gap || '32') || 32;
    const colWidth = (gridRect.width - gap * (cols - 1)) / cols;

    bin.style.width = `${colWidth}px`;
    if (styles.font) bin.style.font = styles.font;
    bin.style.lineHeight = styles.lineHeight;
    
    const nodes = Array.from(tempContainer.children) as HTMLElement[];
    
    if (cols === 1) {
        grid.innerHTML = ''; // Clear previous columns
        const colDiv = document.createElement('div');
        colDiv.className = 'masonry-col';
        nodes.forEach(node => colDiv.appendChild(node.cloneNode(true)));
        grid.appendChild(colDiv);
        bin.innerHTML = '';
        return;
    }

    const blocks = nodes.map((el, i) => ({
        idx: i,
        height: el.getBoundingClientRect().height,
    }));
    bin.innerHTML = ''; // Clear bin after measurement

    if (!blocks.length) return;
    
    const columns = Array.from({ length: cols }, () => ({ blocks: [] as any[], height: 0, items: [] as Section<T>[] }));

    blocks.sort((a, b) => b.height - a.height);
    
    for (const block of blocks) {
        const lightestColumn = columns.reduce((prev, curr) => (curr.height < prev.height ? curr : prev));
        lightestColumn.blocks.push(block);
        lightestColumn.items.push(sections[block.idx]);
        lightestColumn.height += block.height;
    }
    
    grid.innerHTML = ''; // Clear the grid before adding new columns
    for (const col of columns) {
        const colDiv = document.createElement('div');
        colDiv.className = 'masonry-col';
        // Sort items by original index before rendering
        const sortedItems = col.items.sort((a,b) => sections.indexOf(a) - sections.indexOf(b));
        for (const section of sortedItems) {
          const sectionEl = document.createElement('div');
          sectionEl.className = cn("section mb-6 break-inside-avoid", sectionClassName);
          
          const headingEl = document.createElement('h3');
          headingEl.className = cn("text-lg font-bold font-headline mb-3 text-card-foreground", headingClassName);
          headingEl.textContent = section.heading;
          
          const listEl = document.createElement('ul');
          listEl.className = cn("space-y-0", listClassName);
          
          for (const item of section.items) {
            const itemEl = document.createElement('li');
            itemEl.className = 'border-b border-border';
            itemEl.innerHTML = renderItem(item) as string; // Unsafe but necessary for this dynamic approach
            listEl.appendChild(itemEl);
          }
          
          sectionEl.appendChild(headingEl);
          sectionEl.appendChild(listEl);
          colDiv.appendChild(sectionEl);
        }
        grid.appendChild(colDiv);
    }
     // Manually re-attach Next.js Link behavior
    grid.querySelectorAll('a[data-next-link]').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const href = link.getAttribute('href');
            if (href) {
                // This is a simplified navigation. For a full solution, you might need Next's router.
                // For this context, we assume a full page reload is acceptable if direct navigation fails.
                window.location.href = href;
            }
        });
    });


  }, [gridId, sections, renderItem, className, sectionClassName, headingClassName, listClassName]);

  useEffect(() => {
    if (sections.length === 0) return;

    const debounce = (func: Function, delay: number) => {
      let timeout: NodeJS.Timeout;
      return (...args: any[]) => {
        clearTimeout(timeout);
        timeout = setTimeout(() => func(...args), delay);
      };
    };
    
    const handleResize = debounce(() => balanceGrid(), 150);

    balanceGrid();
    window.addEventListener('resize', handleResize);
    
    if (document.fonts) {
        document.fonts.ready.then(() => balanceGrid());
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      const bin = document.getElementById('measureBin');
      if (bin && bin.parentElement === document.body) {
        document.body.removeChild(bin);
      }
    };
  }, [sections, balanceGrid]);

  return (
    <div id={gridId} className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 items-start", className)}>
        {/* Content is injected by JS */}
    </div>
  );
}
