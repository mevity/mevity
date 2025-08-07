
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
import { Button } from '@/components/ui/button';
import {
  Home,
  Compass,
  Users,
  MessageCircle,
  Clapperboard,
  PlusSquare,
  User,
  MoreHorizontal,
  Bell,
  Search,
  UserCheck,
} from 'lucide-react';
import { UserNav } from './user-nav';
import { ThemeToggle } from './theme-toggle';
import { Badge } from '@/components/ui/badge';

const navItems = [
  { href: '/feed', icon: Home, label: 'For You' },
  { href: '/explore', icon: Compass, label: 'Explore' },
  { href: '/following', icon: UserCheck, label: 'Following' },
  { href: '/friends', icon: Users, label: 'Friends' },
  { href: '/messages', icon: MessageCircle, label: 'Messages' },
  { href: '/activity', icon: Bell, label: 'Activity', badge: 27 },
  { href: '/live', icon: Clapperboard, label: 'LIVE' },
  { href: '/upload', icon: PlusSquare, label: 'Upload' },
  { href: '/profile', icon: User, label: 'Profile' },
  { href: '/more', icon: MoreHorizontal, label: 'More' },
];

function TikTokLogo() {
  return (
    <svg
      className="h-8 w-auto text-foreground"
      viewBox="0 0 286 326"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g clipPath="url(#clip0_1_2)">
        <path
          d="M174.463 24.4526C163.513 24.4526 154.513 33.4526 154.513 44.4026V164.533C154.513 175.483 163.513 184.483 174.463 184.483C185.413 184.483 194.413 175.483 194.413 164.533V44.4026C194.413 33.4526 185.413 24.4526 174.463 24.4526Z"
          fill="#FF0050"
        />
        <path
          d="M116.353 0C90.2527 0 69.0027 21.25 69.0027 47.35V169.58C69.0027 180.53 78.0027 189.53 88.9527 189.53C99.9027 189.53 108.903 180.53 108.903 169.58V47.35C108.903 33.3 99.9027 24.3 88.9527 24.3C85.6027 24.3 82.2527 24.3 79.2527 26.25C78.9027 24.45 78.9027 22.5 78.9027 21.45C80.3027 20.75 81.7527 20.2 83.2527 19.8C86.6527 18.8 90.1527 18.65 93.6527 18.7C105.203 18.9 116.153 27.65 117.153 39.15V132.33C142.403 111.43 180.453 107.43 210.603 125.43C213.353 127.13 215.953 129.23 218.403 131.58V80.2127C218.403 69.2627 227.403 60.2627 238.353 60.2627C249.303 60.2627 258.303 69.2627 258.303 80.2127V211.533C258.303 274.683 206.153 325.333 142.053 325.333C78.2527 325.333 26.1527 274.933 26.1527 211.533C26.1527 179.833 38.6527 151.133 59.7027 130.433L59.8527 130.283V196.533C33.6027 204.333 16.0027 228.633 16.0027 257.583C16.0027 292.133 44.5027 319.983 79.0527 319.983C113.603 319.983 142.053 292.133 142.053 257.583C142.053 246.783 139.553 236.533 135.153 227.433L135.053 227.233V40.2027C131.253 29.5027 124.503 19.9527 116.353 12.9027V0Z"
          fill="url(#paint0_linear_1_2)"
        />
        <path
          d="M174.441 24.3027C163.491 24.3027 154.491 33.3027 154.491 44.2527V164.383C154.491 175.333 163.491 184.333 174.441 184.333C185.391 184.333 194.391 175.333 194.391 164.383V44.2527C194.391 33.3027 185.391 24.3027 174.441 24.3027Z"
          fill="#25F4EE"
        />
        <path
          d="M218.401 131.581V80.2115C218.401 69.2615 227.401 60.2615 238.351 60.2615C249.301 60.2615 258.301 69.2615 258.301 80.2115V211.531C258.301 274.681 206.151 325.331 142.051 325.331C78.2515 325.331 26.1515 274.931 26.1515 211.531C26.1515 179.831 38.6515 151.131 59.7015 130.431L59.8515 130.281V196.531C33.6015 204.331 16.0015 228.631 16.0015 257.581C16.0015 292.131 44.5015 319.981 79.0515 319.981C113.601 319.981 142.051 292.131 142.051 257.581C142.051 246.781 139.551 236.531 135.151 227.431L135.051 227.231V40.2015C131.251 29.5015 124.501 19.9515 116.351 12.9015V0C90.2515 0 69.0015 21.25 69.0015 47.35V169.58C69.0015 180.53 78.0015 189.53 88.9515 189.53C99.9015 189.53 108.901 180.53 108.901 169.58V47.35C108.901 33.3 99.9015 24.3 88.9515 24.3C85.6015 24.3 82.2515 24.3 79.2515 26.25C78.9015 24.45 78.9015 22.5 78.9015 21.45C80.3015 20.75 81.7515 20.2 83.2515 19.8C86.6515 18.8 90.1515 18.65 93.6515 18.7C105.201 18.9 116.151 27.65 117.151 39.15V132.33C142.401 111.43 180.451 107.43 210.601 125.43C213.351 127.13 215.951 129.23 218.401 131.581Z"
          fill="black"
        />
      </g>
      <defs>
        <linearGradient
          id="paint0_linear_1_2"
          x1="137"
          y1="12.5"
          x2="137"
          y2="206.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <clipPath id="clip0_1_2">
          <path
            d="M0 0H286V326H0V0Z"
            fill="white"
            transform="translate(0.5)"
          />
        </clipPath>
      </defs>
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
              <TikTokLogo />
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
