'use client';

import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function Logo({ className }: { className?: string }) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const darkLogo = "https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FMevity%20Logo%20Light.svg?alt=media&token=803ef080-29ef-4411-bfbe-bc52a71f34b4";
  const lightLogo = "https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FMevity%20Logo%20Dark.svg?alt=media&token=8e2494e3-0916-465f-8e91-202c1322e4d0";
  
  if (!mounted) {
    return (
       <Link href="/" className={cn("relative flex items-center h-10 w-28", className)}>
         <Image 
            src={darkLogo}
            alt="Mevity Logo"
            fill
            priority
            className="object-contain"
        />
       </Link>
    );
  }

  const isDark = resolvedTheme === 'dark';

  return (
    <Link href="/" className={cn("relative flex items-center h-10 w-28", className)}>
        {/* Dark logo for light theme */}
        <Image 
            src={darkLogo}
            alt="Mevity Logo for Light Theme"
            fill
            priority
            className={cn("object-contain transition-opacity duration-300", isDark ? 'opacity-0' : 'opacity-100')}
        />
        {/* Light logo for dark theme */}
        <Image 
            src={lightLogo}
            alt="Mevity Logo for Dark Theme"
            fill
            priority
            className={cn("object-contain transition-opacity duration-300", isDark ? 'opacity-100' : 'opacity-0')}
        />
    </Link>
  );
}
