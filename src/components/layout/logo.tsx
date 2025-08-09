import Link from 'next/link';
import { cn } from '@/lib/utils';

export default function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("text-3xl font-bold font-logo text-foreground", className)}>
      Mevity
    </Link>
  );
}
