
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
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  Home,
  Users,
  LayoutGrid,
  ShieldCheck,
  LifeBuoy,
  Leaf,
} from 'lucide-react';
import { UserNav } from './user-nav';
import { ThemeToggle } from './theme-toggle';

const navItems = [
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/groups', icon: Users, label: 'Groups' },
  { href: '/practitioners', icon: LayoutGrid, label: 'Practitioners' },
  { href: '/moderation', icon: ShieldCheck, label: 'Moderation' },
];

export default function MainNav() {
  const pathname = usePathname();

  return (
    <>
      <SidebarHeader className="px-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
              <Leaf className="h-6 w-6" />
            </Button>
            <h1 className="text-xl font-bold text-primary font-headline group-data-[collapsible=icon]:hidden">
              Mevity Connect
            </h1>
          </div>
          <ThemeToggle />
        </div>
      </SidebarHeader>
      <SidebarContent className="px-4">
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
      <SidebarFooter className="px-4">
         <UserNav />
      </SidebarFooter>
    </>
  );
}
