
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarCheck, UserCheck, Users, TrendingUp } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

type DashboardStatsProps = {
  bookings: number;
  following: number;
  friends: number;
};

const StatCard = ({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: number;
  icon: React.ElementType;
}) => (
  <Card>
    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle className="text-sm font-medium">{title}</CardTitle>
      <Icon className="h-4 w-4 text-muted-foreground" />
    </CardHeader>
    <CardContent>
      <div className="text-2xl font-bold">{value}</div>
    </CardContent>
  </Card>
);

export default function DashboardStats({
  bookings,
  following,
  friends,
}: DashboardStatsProps) {
  const stats = [
    { title: 'Upcoming Bookings', value: bookings, icon: CalendarCheck },
    { title: 'Following', value: following, icon: UserCheck },
    { title: 'Friends', value: friends, icon: Users },
    { title: 'Weekly Progress', value: 12, icon: TrendingUp }, // Placeholder
  ];
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}

DashboardStats.Skeleton = function DashboardStatsSkeleton() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <Card key={i}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-4" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-8 w-12" />
             <Skeleton className="h-3 w-28 mt-1" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
