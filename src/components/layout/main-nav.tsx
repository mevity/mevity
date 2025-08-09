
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
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarMenuBadge,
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
  BookUser,
  Library,
  Calendar,
  BookOpen,
} from 'lucide-react';
import { UserNav } from './user-nav';
import { ThemeToggle } from './theme-toggle';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '../ui/collapsible';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

const mainNavItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/feed', icon: Home, label: 'Feed' },
  { href: '/messages', icon: MessageSquare, label: 'Messages', badge: '0' },
];

const communityNavItems = [
  { href: '/us/find', icon: Heart, label: 'Practitioners' },
];

const myNetworkNavItems = [
    { href: '/following', icon: UserCheck, label: 'Following' },
    { href: '/friends', icon: BookUser, label: 'Friends' },
    { href: '/bookmarks', icon: Bookmark, label: 'Bookmarks' },
    { href: '/groups', icon: Users, label: 'Groups' },
    { href: '/events', icon: Calendar, label: 'Events' },
    { href: '/courses', icon: BookOpen, label: 'Courses' },
]

const NavGroup = ({ label, items, icon: Icon }: { label: string, items: {href: string, label: string, icon: React.ElementType}[], icon: React.ElementType }) => {
    const pathname = usePathname();
    const isFindActive = (href: string) => {
        if (href.endsWith('/find')) {
        return pathname.includes('/find');
        }
        return pathname === href;
    }
    const isActive = items.some(item => isFindActive(item.href));

    return (
        <Collapsible defaultOpen={isActive}>
            <CollapsibleTrigger asChild className="w-full">
                <SidebarMenuButton size="lg" className="w-full justify-start group" isActive={isActive}>
                    <Icon className="h-5 w-5" />
                    <span>{label}</span>
                    <ChevronRight className={cn("ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-90")} />
                </SidebarMenuButton>
            </CollapsibleTrigger>
            <CollapsibleContent>
                <SidebarMenuSub>
                    {items.map(item => (
                        <SidebarMenuSubItem key={item.href}>
                             <Link href={item.href}>
                                <SidebarMenuSubButton isActive={isFindActive(item.href)} className="gap-4">
                                     <item.icon className="h-5 w-5" />
                                     <span>{item.label}</span>
                                </SidebarMenuSubButton>
                            </Link>
                        </SidebarMenuSubItem>
                    ))}
                </SidebarMenuSub>
            </CollapsibleContent>
        </Collapsible>
    )
}


export default function MainNav() {
  const pathname = usePathname();

  const isFindActive = (href: string) => {
    if (href.endsWith('/find')) {
      return pathname.includes('/find');
    }
    return pathname === href;
  }
  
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
          {mainNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
                <Link href={item.href}>
                    <SidebarMenuButton
                        size="lg"
                        isActive={isFindActive(item.href)}
                        tooltip={{
                            children: item.label,
                        }}
                    >
                        <item.icon className="h-5 w-5" />
                        <span>{item.label}</span>
                        {item.badge && <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>}
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
          ))}
          <SidebarMenuItem>
             <Link href="/us/find">
                <SidebarMenuButton
                    size="lg"
                    isActive={isFindActive('/us/find')}
                    tooltip={{
                        children: "Practitioners",
                    }}
                >
                    <Heart className="h-5 w-5" />
                    <span>Practitioners</span>
                </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <NavGroup label="My Network" items={myNetworkNavItems} icon={Library}/>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <UserNav />
      </SidebarFooter>
    </>
  );
}
