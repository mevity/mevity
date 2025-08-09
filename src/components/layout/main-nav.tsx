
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
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from '@/components/ui/sheet';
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
import { useActivity, type Activity as ActivityItem } from '@/contexts/ActivityContext';
import Logo from './logo';
import React, { useState } from 'react';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const discoverNavItems = [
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

type FilterType = 'all' | 'like' | 'comment' | 'mention' | 'follow';

const filterButtons: { label: string; type: FilterType }[] = [
  { label: 'All', type: 'all' },
  { label: 'Likes', type: 'like' },
  { label: 'Comments', type: 'comment' },
  { label: 'Mentions', type: 'mention' },
  { label: 'Followers', type: 'follow' },
];

function ActivityRow({ activity }: { activity: ActivityItem }) {
  const isSystem = activity.type === 'system';
  const profileLink = activity.user ? `/user/${activity.user.username}` : '#';

  return (
    <Link href={profileLink} className={cn("flex items-center gap-4 py-3 px-4 hover:bg-muted/50 rounded-lg", !activity.read && 'font-semibold')}>
      <div className="relative">
        <Avatar className="h-12 w-12">
            <AvatarImage src={activity.user?.avatarUrl} alt={activity.user?.name || 'System Notification'} title={activity.user?.name || 'System Notification'} />
            <AvatarFallback>
                {isSystem ? <Bell /> : activity.user?.name.charAt(0)}
            </AvatarFallback>
        </Avatar>
        {!activity.read && <div className="absolute top-0 right-0 h-2.5 w-2.5 rounded-full bg-red-500 border-2 border-background"></div>}
      </div>
      <div className="flex-1">
        <p className="text-sm">
          <span className="font-bold">{isSystem ? 'System Notification' : activity.user?.name}</span>
          <span className="text-muted-foreground ml-1">{activity.content}</span>
        </p>
        <p className="text-xs text-muted-foreground">{new Date(activity.date).toLocaleDateString(undefined, { month: 'short', day: 'numeric'})}</p>
      </div>
       {activity.type === 'follow' ? (
           <Button>Follow back</Button>
       ) : (
           <ChevronRightIcon className="h-5 w-5 text-muted-foreground" />
       )}
    </Link>
  )
}

function ActivityFeed() {
  const { activities } = useActivity();
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  
  const filteredActivities = activities.filter(activity => {
      if (activeFilter === 'all') return true;
      if (activeFilter === 'mention') return activity.type === 'mention'; // Assuming 'mention' covers tags as well
      return activity.type === activeFilter;
  });

  const previousActivities = filteredActivities;

  return (
    <>
        <div className="p-4 border-b">
            <div className="flex flex-wrap gap-2">
                {filterButtons.map(({label, type}) => (
                    <Button 
                        key={type}
                        variant={activeFilter === type ? 'default' : 'secondary'}
                        onClick={() => setActiveFilter(type)}
                        className="rounded-full"
                        size="sm"
                    >
                        {label}
                    </Button>
                ))}
            </div>
        </div>
        <main className="p-4 flex-1 overflow-y-auto">
             <h2 className="text-sm font-semibold text-muted-foreground mb-2">Previous</h2>
            <div className="space-y-1">
                {previousActivities.map(activity => (
                    <ActivityRow key={activity.id} activity={activity} />
                ))}
            </div>
        </main>
    </>
  );
}


export default function MainNav() {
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
  
  return (
    <>
      <SidebarHeader>
        <div className="flex items-center justify-between px-2 py-1">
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
            <Sheet onOpenChange={(open) => { if (open) markAllAsRead() }}>
                <SheetTrigger asChild>
                    <SidebarMenuButton
                        size="lg"
                        tooltip={{
                            children: "Activity",
                        }}
                    >
                        <Bell className="h-5 w-5" />
                        <span>Activity</span>
                        {activityUnreadCount > 0 && <SidebarMenuBadge>{activityUnreadCount.toString()}</SidebarMenuBadge>}
                    </SidebarMenuButton>
                </SheetTrigger>
                <SheetContent className="w-[24rem] sm:w-[24rem] p-0 border-none flex flex-col" side="left">
                    <SheetHeader className="p-4 border-b text-left">
                        <SheetTitle className="text-2xl font-bold font-headline">Notifications</SheetTitle>
                    </SheetHeader>
                    <ActivityFeed />
                </SheetContent>
            </Sheet>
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
