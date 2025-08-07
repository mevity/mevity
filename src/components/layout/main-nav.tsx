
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
  Search,
  LayoutGrid,
  Compass,
  UserCheck,
  ShieldCheck,
} from 'lucide-react';
import { UserNav } from './user-nav';
import { ThemeToggle } from './theme-toggle';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

const navItems = [
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/following', icon: UserCheck, label: 'Following' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/groups', icon: Users, label: 'Groups' },
  { href: '/practitioners', icon: LayoutGrid, label: 'Practitioners' },
  { href: '/moderation', icon: ShieldCheck, label: 'Moderation' },
];

export default function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold">Mevity</span>
            </Link>
          </div>
          <ThemeToggle />
        </div>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <SidebarInput placeholder="Search" className="pl-8 bg-white dark:bg-background" />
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
