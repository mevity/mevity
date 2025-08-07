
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
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const navItems = [
  { href: '/feed', icon: Home, label: 'For You' },
  { href: '/groups', icon: Users, label: 'Following' },
  { href: '/practitioners', icon: Compass, label: 'Explore' },
  { href: '/discover', icon: Clapperboard, label: 'LIVE' },
  { href: '/moderation', icon: User, label: 'Profile' },

];

function MevityLogo() {
    return (
        <Image
            src="https://i.ibb.co/3740jB1/mevity-logo.png"
            alt="Mevity Logo"
            width={90}
            height={32}
            className="text-primary"
            priority
        />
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
          <SidebarMenuItem>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
              <PlusSquare />
              <span>Create</span>
            </Button>
          </SidebarMenuItem>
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
