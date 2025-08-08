
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Users, Eye, DollarSign, FileText } from 'lucide-react';
import type { Practitioner } from '@/lib/mock-data';
import Link from 'next/link';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import AvailabilityCard from './availability-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

type PractitionerDashboardProps = {
  practitioner: Practitioner;
};

const chartConfigs = {
  views: {
    label: "Page Views",
    color: "hsl(var(--chart-2))",
  },
  revenue: {
    label: "Revenue",
    color: "hsl(var(--chart-1))",
  },
  followers: {
    label: "Followers",
    color: "hsl(var(--chart-3))",
  },
  bookings: {
    label: "Bookings",
    color: "hsl(var(--chart-4))",
  },
} satisfies Record<string, ChartConfig[string]>;

const StatCard = ({ title, value, icon: Icon, description }: { title: string; value: string; icon: React.ElementType, description: string }) => (
    <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
            <div className="text-2xl font-bold">{value}</div>
            <p className="text-xs text-muted-foreground">{description}</p>
        </CardContent>
    </Card>
);

export default function PractitionerDashboard({ practitioner }: PractitionerDashboardProps) {
    const [activeMetric, setActiveMetric] = useState<keyof typeof chartConfigs>('views');
    const [chartData, setChartData] = useState<any[]>([]);
    const [totals, setTotals] = useState({ revenue: 0, followers: 0, bookings: 0, views: 0 });

    useEffect(() => {
        const generateChartData = () => {
            const data = [];
            const today = new Date();
            let totalRevenue = 0;
            let totalFollowers = 0;
            let totalBookings = 0;
            let totalViews = 0;

            for (let i = 11; i >= 0; i--) {
                const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
                const month = date.toLocaleString('default', { month: 'short' });
                const monthViews = Math.floor(Math.random() * 500) + 100;
                const monthRevenue = Math.floor(Math.random() * 3000) + 500;
                const monthFollowers = Math.floor(Math.random() * 50) + 10;
                const monthBookings = Math.floor(Math.random() * 30) + 5;
                
                data.push({
                    month: month,
                    views: monthViews,
                    revenue: monthRevenue,
                    followers: monthFollowers,
                    bookings: monthBookings,
                });

                totalViews += monthViews;
                totalRevenue += monthRevenue;
                totalFollowers += monthFollowers;
                totalBookings += monthBookings;
            }
            setChartData(data);
            setTotals({
                revenue: totalRevenue,
                followers: totalFollowers,
                bookings: totalBookings,
                views: totalViews,
            });
        };
        generateChartData();
    }, []);

    const chartConfig: ChartConfig = {
        [activeMetric]: chartConfigs[activeMetric]
    };

    const metricLabels = {
        views: 'Page Views',
        revenue: 'Total Revenue',
        followers: 'New Followers',
        bookings: 'Total Bookings',
    };

  return (
    <div className="container mx-auto p-6 md:p-8">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-headline">Welcome back, {practitioner.name}!</h1>
          <p className="text-muted-foreground mt-1">
            Here's what's happening with your practice.
          </p>
        </div>
        <Button asChild className="w-full md:w-auto">
          <Link href={`/p/${practitioner.username}`}>View Public Profile</Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard title="Total Revenue" value={`$${totals.revenue.toLocaleString()}`} icon={DollarSign} description="Last 12 months" />
        <StatCard title="New Followers" value={totals.followers.toLocaleString()} icon={Users} description="Last 12 months" />
        <StatCard title="Total Bookings" value={totals.bookings.toLocaleString()} icon={Calendar} description="Last 12 months" />
        <StatCard title="Profile Views" value={totals.views.toLocaleString()} icon={Eye} description="Last 12 months" />
      </div>
      
      <Tabs defaultValue="overview">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="content">Content</TabsTrigger>
          <TabsTrigger value="clients">Clients</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
             <Card>
              <CardHeader className="flex-row items-center justify-between gap-4">
                <div className="space-y-1.5">
                    <CardTitle>Profile Performance</CardTitle>
                    <CardDescription>
                      Showing {metricLabels[activeMetric]} for the last 12 months
                    </CardDescription>
                </div>
                <Select value={activeMetric} onValueChange={(value) => setActiveMetric(value as keyof typeof chartConfigs)}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select metric" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="views">Page Views</SelectItem>
                        <SelectItem value="revenue">Total Revenue</SelectItem>
                        <SelectItem value="followers">New Followers</SelectItem>
                        <SelectItem value="bookings">Total Bookings</SelectItem>
                    </SelectContent>
                </Select>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                  <BarChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                      top: 20,
                      right: 20,
                      bottom: 20,
                      left: 20,
                    }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                    />
                    <YAxis
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      width={activeMetric === 'revenue' ? 50 : 30}
                      tickFormatter={(value) => activeMetric === 'revenue' ? `$${(value / 1000)}k` : value.toString()}
                    />
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dot" />}
                    />
                    <Bar
                      dataKey={activeMetric}
                      fill={`var(--color-${activeMetric})`}
                      radius={4}
                    />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="schedule" className="mt-6">
            <AvailabilityCard />
        </TabsContent>
        <TabsContent value="content" className="mt-6">
            <Card className="flex flex-col h-full items-center justify-center py-16 bg-muted/50">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <FileText className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-center">Content Tools</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow pt-4 text-center text-muted-foreground">
                    <p className="mb-4">Tools for managing your posts, articles, and courses are on the way.</p>
                    <Button>Create a New Post</Button>
                </CardContent>
            </Card>
        </TabsContent>
        <TabsContent value="clients" className="mt-6">
             <Card className="flex flex-col h-full items-center justify-center py-16 bg-muted/50">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <Users className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-center">Client Management</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow pt-4 text-center text-muted-foreground">
                    <p className="mb-4">Your client list and management tools will be available here soon.</p>
                </CardContent>
            </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
