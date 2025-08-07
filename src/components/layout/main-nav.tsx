
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarContent,
  SidebarInput,
} from '@/components/ui/sidebar';
import {
  Home,
  Users,
  ShieldCheck,
  Search,
  MessageCircle,
  Clapperboard,
  PlusSquare,
  User,
  Heart,
  Compass
} from 'lucide-react';
import { UserNav } from './user-nav';
import { ThemeToggle } from './theme-toggle';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/groups', icon: Users, label: 'Groups' },
  { href: '/practitioners', icon: Heart, label: 'Practitioners' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/moderation', icon: ShieldCheck, label: 'Moderation' },

];

function MevityLogo() {
    return (
        <svg
        className="h-8 w-auto text-primary"
        viewBox="0 0 128 128"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        >
        <path
            d="M64 0C28.7 0 0 28.7 0 64C0 99.3 28.7 128 64 128C99.3 128 128 99.3 128 64C128 28.7 99.3 0 64 0ZM85.5 106.8C78.3 111.4 71 113.8 63.3 113.8C55.6 113.8 48.3 111.4 41.1 106.8C35.8 103.3 31.4 98.9 27.8 93.6C24.3 88.3 22.5 82.2 22.5 75.6C22.5 69 24.3 62.9 27.8 57.6C31.4 52.3 35.8 47.9 41.1 44.4C48.3 39.8 55.6 37.4 63.3 37.4C71 37.4 78.3 39.8 85.5 44.4C90.8 47.9 95.2 52.3 98.8 57.6C102.3 62.9 104.1 69 104.1 75.6C104.1 82.2 102.3 88.3 98.8 93.6C95.2 98.9 90.8 103.3 85.5 106.8Z"
            fill="currentColor"
        />
        <path
            d="M63.3 43.2C59.9 43.2 56.7 43.9 53.7 45.4C50.7 46.9 48.2 49 46.2 51.7L54.1 60.4C54.2 60.1 54.4 59.8 54.7 59.5C55 59.2 55.4 58.9 55.8 58.6C56.2 58.3 56.7 58.1 57.2 57.8C57.7 57.5 58.3 57.3 58.9 57.1C59.5 56.9 60.1 56.8 60.8 56.7C61.5 56.6 62.2 56.5 62.9 56.5C63.6 56.5 64.3 56.6 65 56.7C65.7 56.8 66.3 56.9 66.9 57.1C67.5 57.3 68.1 57.5 68.6 57.8C69.1 58.1 69.6 58.3 70 58.6C70.4 58.9 70.8 59.2 71.1 59.5C71.4 59.8 71.6 60.1 71.7 60.4L79.6 51.7C77.6 49 75.1 46.9 72.1 45.4C69.1 43.9 65.9 43.2 63.3 43.2ZM71.8 61.6C71.6 61.2 71.4 60.8 71.2 60.5L63.3 69.2L55.4 60.5C55.2 60.8 55 61.2 54.8 61.6C53.7 63.5 53.1 65.6 53.1 67.9C53.1 69.2 53.3 70.4 53.7 71.5C54.1 72.6 54.6 73.6 55.3 74.4C56 75.2 56.8 75.9 57.8 76.4C58.8 76.9 59.9 77.1 61.1 77.1L61.1 92L65.5 92L65.5 77.1C66.7 77.1 67.8 76.9 68.8 76.4C69.8 75.9 70.6 75.2 71.3 74.4C72 73.6 72.5 72.6 72.9 71.5C73.3 70.4 73.5 69.2 73.5 67.9C73.5 65.6 72.9 63.5 71.8 61.6Z"
            fill="white"
        />
        </svg>
    );
}

export default function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <MevityLogo />
            </Link>
          </div>
          <ThemeToggle />
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <SidebarInput placeholder="Search" className="pl-8" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{
                  children: item.label,
                }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                  {item.badge && (
                    <Badge variant="destructive" className="ml-auto">
                      {item.badge}
                    </Badge>
                  )}
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <UserNav />
      </SidebarFooter>
    </>
  );
}
