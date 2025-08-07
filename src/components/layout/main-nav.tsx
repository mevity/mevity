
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
  Compass,
  UserCheck,
  ShieldCheck,
  Settings,
  Heart,
} from 'lucide-react';
import { UserNav } from './user-nav';
import { ThemeToggle } from './theme-toggle';

const navItems = [
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/following', icon: UserCheck, label: 'Following' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/groups', icon: Users, label: 'Groups' },
  { href: '/practitioners', icon: Heart, label: 'Practitioners' },
  { href: '/moderation', icon: ShieldCheck, label: 'Moderation' },
];

export default function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between px-2 pt-2">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-xl font-bold">Mevity</span>
            </Link>
          <ThemeToggle />
        </div>
         <div className="relative p-2 pt-0">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
              <Search className="h-4 w-4 text-muted-foreground" />
            </div>
            <SidebarInput placeholder="Search" className="h-10 rounded-full pl-10 bg-white dark:bg-card" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                size="lg"
                isActive={pathname.startsWith(item.href)}
                tooltip={{
                  children: item.label,
                }}
              >
                <Link href={item.href}>
                  <item.icon className="h-5 w-5" />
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
