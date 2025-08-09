import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';

export default function Logo({ className }: { className?: string }) {
  const { theme } = useTheme();

  // In the future, you can provide a dark logo URL here
  const lightLogo = "https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FMevity%20Logo%20Light.svg?alt=media&token=803ef080-29ef-4411-bfbe-bc52a71f34b4";
  const darkLogo = "https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FMevity%20Logo%20Light.svg?alt=media&token=803ef080-29ef-4411-bfbe-bc52a71f34b4"; // Using light as placeholder
  
  const logoSrc = theme === 'dark' ? lightLogo : darkLogo;

  return (
    <Link href="/" className={cn("relative flex items-center h-10 w-28", className)}>
       <Image 
        src={logoSrc}
        alt="Mevity Logo"
        fill
        priority
        className="object-contain"
       />
    </Link>
  );
}
