
'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function Logo({ className }: { className?: string }) {
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const lightThemeLogo = "https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FMevity%20Logo%20Light.svg?alt=media&token=803ef080-29ef-4411-bfbe-bc52a71f34b4";
  const darkThemeLogo = "https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FMevity%20Logo%20Dark.svg?alt=media&token=8e2494e3-0916-465f-8e91-202c1322e4d0";

  return (
    <Link href="/" className={cn("relative flex items-center h-10 w-28", className)}>
        {/* This is the dark logo, which should be visible when the theme is NOT dark. */}
        <Image 
            src={darkThemeLogo}
            alt="Mevity Logo for Light Theme"
            fill
            priority
            className={cn("object-contain transition-opacity duration-300", mounted && resolvedTheme === 'dark' ? 'opacity-0' : 'opacity-100')}
        />
        {/* This is the light logo, which should be visible ONLY when the theme is dark. */}
        <Image 
            src={lightThemeLogo}
            alt="Mevity Logo for Dark Theme"
            fill
            priority
            className={cn("object-contain transition-opacity duration-300", mounted && resolvedTheme === 'dark' ? 'opacity-100' : 'opacity-0')}
        />
    </Link>
  );
}
