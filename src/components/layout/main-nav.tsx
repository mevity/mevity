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
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
            <Leaf className="h-6 w-6" />
          </Button>
          <h1 className="text-xl font-bold text-primary font-headline">
            Mevity Connect
          </h1>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
                <SidebarMenuButton
                  asChild
                  isActive={pathname.startsWith(item.href)}
                  tooltip={{
                    children: item.label,
                  }}
                >
                  <a>
                    <item.icon />
                    <span>{item.label}</span>
                  </a>
                </SidebarMenuButton>
              </Link>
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
