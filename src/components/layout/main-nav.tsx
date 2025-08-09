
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
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Home,
  Users,
  Search,
  Compass,
  UserCheck,
  Heart,
  Bookmark,
  LayoutDashboard,
  MessageSquare,
} from 'lucide-react';
import { UserNav } from './user-nav';
import { ThemeToggle } from './theme-toggle';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/following', icon: UserCheck, label: 'Following' },
  { href: '/friends', icon: Users, label: 'Friends' },
  { href: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/groups', icon: Users, label: 'Groups' },
  { href: '/us/find', icon: Heart, label: 'Practitioners' },
];

export default function MainNav() {
  const pathname = usePathname();
  const params = usePathname();
  const countryCode = params.split('/')[1] || 'us';

  const isFindActive = (href: string) => {
    if (href.endsWith('/find')) {
      return pathname.includes('/find');
    }
    return pathname === href;
  }
  
  const practitionerLink = `/us/find`;

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between px-2 py-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="text-3xl font-bold font-logo">Mevity</span>
            </Link>
          <div className="flex items-center gap-1">
            <ThemeToggle />
            <div className="md:hidden">
                <SidebarTrigger />
            </div>
          </div>
        </div>
      </SidebarHeader>
      <div className="relative p-2">
        <div className="absolute inset-y-0 left-0 flex items-center pl-5 pointer-events-none">
          <Search className="h-5 w-5 text-muted-foreground" />
        </div>
        <SidebarInput
          placeholder="Search..."
          className="pl-12 h-10 rounded-full"
        />
      </div>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => {
            const href = item.href === '/us/find' ? practitionerLink : item.href;
            return (
                <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                    asChild
                    size="lg"
                    isActive={isFindActive(href)}
                    tooltip={{
                    children: item.label,
                    }}
                >
                    <Link href={href}>
                    <item.icon className="h-5 w-5" />
                    <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            )
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <UserNav />
      </SidebarFooter>
    </>
  );
}
