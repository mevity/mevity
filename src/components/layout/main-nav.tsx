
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
  Bell,
  ChevronRight as ChevronRightIcon,
  Briefcase,
} from 'lucide-react';
import { UserNav } from './user-nav';
import { ThemeToggle } from './theme-toggle';
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from '../ui/collapsible';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMessage } from '@/contexts/MessageContext';
import { useActivity } from '@/contexts/ActivityContext';
import Logo from './logo';
import React from 'react';

const discoverNavItems = [
    { href: '/health-topics', icon: Library, label: 'Health Topics' },
    { href: '/us/find', icon: Heart, label: 'Practitioners' },
    { href: '/groups', icon: Users, label: 'Groups' },
    { href: '/events', icon: Calendar, label: 'Events' },
    { href: '/courses', icon: BookOpen, label: 'Courses' },
]

const myNetworkNavItems = [
    { href: '/following', icon: UserCheck, label: 'Following' },
    { href: '/friends', icon: Users, label: 'Friends' },
    { href: '/bookmarks', icon: Bookmark, label: 'Saved Items' },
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

type MainNavProps = {
  isActivityPanelOpen: boolean;
  setActivityPanelOpen: (open: boolean) => void;
};


export default function MainNav({ isActivityPanelOpen, setActivityPanelOpen }: MainNavProps) {
  const pathname = usePathname();
  const { totalUnreadCount } = useMessage();
  const { unreadCount: activityUnreadCount, markAllAsRead } = useActivity();

  const mainNavItems = [
    { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { href: '/feed', icon: Home, label: 'Feed' },
    { href: '/messages', icon: MessageSquare, label: 'Messages', badge: totalUnreadCount > 0 ? totalUnreadCount.toString() : null },
  ];

  const isFindActive = (href: string) => {
    if (href.endsWith('/find')) {
      return pathname.includes('/find');
    }
    return pathname === href;
  }
  
  const handleActivityClick = () => {
    markAllAsRead();
    setActivityPanelOpen(!isActivityPanelOpen);
  }

  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between px-2 pt-3 pb-1">
            <Logo className="w-24" />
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
          <SidebarMenuItem>
            <Link href="/dashboard">
              <SidebarMenuButton size="lg" isActive={isFindActive('/dashboard')} tooltip={{children: "Dashboard"}}>
                <LayoutDashboard className="h-5 w-5" />
                <span>Dashboard</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/feed">
              <SidebarMenuButton size="lg" isActive={isFindActive('/feed')} tooltip={{children: "Feed"}}>
                <Home className="h-5 w-5" />
                <span>Feed</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <Link href="/messages">
              <SidebarMenuButton size="lg" isActive={isFindActive('/messages')} tooltip={{children: "Messages"}}>
                <MessageSquare className="h-5 w-5" />
                <span>Messages</span>
                {totalUnreadCount > 0 && <SidebarMenuBadge>{totalUnreadCount.toString()}</SidebarMenuBadge>}
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" tooltip={{children: "Activity",}} onClick={handleActivityClick}>
              <Bell className="h-5 w-5" />
              <span>Activity</span>
              {activityUnreadCount > 0 && <SidebarMenuBadge>{activityUnreadCount.toString()}</SidebarMenuBadge>}
            </SidebarMenuButton>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <NavGroup label="Discover" items={discoverNavItems} icon={Compass}/>
          </SidebarMenuItem>
           <SidebarMenuItem>
            <NavGroup label="My Network" items={myNetworkNavItems} icon={BookUser}/>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <UserNav />
      </SidebarFooter>
    </>
  );
}
