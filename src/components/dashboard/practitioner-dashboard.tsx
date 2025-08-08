
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Users, Eye, DollarSign, FileText, TrendingUp, TrendingDown, BarChart2 } from 'lucide-react';
import type { Practitioner } from '@/lib/mock-data';
import Link from 'next/link';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import AvailabilityCard from './availability-card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

type PractitionerDashboardProps = {
  practitioner: Practitioner;
};

type Metric = 'revenue' | 'followers' | 'bookings' | 'engagement';

const chartConfigs = {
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
  views: {
    label: "Page Views",
    color: "hsl(var(--chart-2))",
  },
  likes: {
    label: "Likes",
    color: "hsl(var(--chart-1))",
  },
  comments: {
    label: "Comments",
    color: "hsl(var(--chart-3))",
  },
  shares: {
    label: "Shares",
    color: "hsl(var(--chart-5))",
  },
} satisfies Record<string, ChartConfig[string]>;

const StatCard = ({ title, value, previousValue, icon: Icon, format = (v) => v.toLocaleString() }: { title: string; value: number; previousValue: number; icon: React.ElementType, format?: (value: number) => string; }) => {
    const percentageChange = previousValue > 0 ? ((value - previousValue) / previousValue) * 100 : value > 0 ? 100 : 0;
    const isPositive = percentageChange >= 0;

    return (
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-2xl font-bold">{format(value)}</div>
                <div className="text-xs text-muted-foreground flex items-center">
                    <span className={cn("font-semibold flex items-center", isPositive ? "text-green-600" : "text-red-500")}>
                        {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                        <span className="ml-1">{percentageChange.toFixed(1)}%</span>
                    </span>
                     <span className="ml-1">from last month</span>
                </div>
            </CardContent>
        </Card>
    );
};

export default function PractitionerDashboard({ practitioner }: PractitionerDashboardProps) {
    const [activeMetric, setActiveMetric] = useState<Metric>('bookings');
    const [chartData, setChartData] = useState<any[]>([]);

    useEffect(() => {
        const generateChartData = () => {
            const data = [];
            const today = new Date();

            for (let i = 11; i >= 0; i--) {
                const date = new Date(today.getFullYear(), today.getMonth() - i, 1);
                const month = date.toLocaleString('default', { month: 'short' });
                
                data.push({
                    month: month,
                    revenue: Math.floor(Math.random() * 3000) + 500,
                    followers: Math.floor(Math.random() * 50) + 10,
                    bookings: Math.floor(Math.random() * 30) + 5,
                    views: Math.floor(Math.random() * 500) + 100,
                    likes: Math.floor(Math.random() * 800) + 200,
                    comments: Math.floor(Math.random() * 100) + 20,
                    shares: Math.floor(Math.random() * 50) + 10,
                });
            }
            setChartData(data);
        };
        generateChartData();
    }, []);

    const chartConfig = activeMetric === 'engagement' ? {
        views: chartConfigs.views,
        likes: chartConfigs.likes,
        comments: chartConfigs.comments,
        shares: chartConfigs.shares,
    } : {
        [activeMetric]: chartConfigs[activeMetric as keyof typeof chartConfigs]
    };
    

    const metricLabels: Record<Metric, string> = {
        revenue: 'Total Revenue',
        followers: 'New Followers',
        bookings: 'Total Bookings',
        engagement: 'Overall Engagement',
    };
    
    const latestMonth = chartData[chartData.length - 1] || {};
    const previousMonth = chartData[chartData.length - 2] || {};
    const totalEngagement = (latestMonth.views || 0) + (latestMonth.likes || 0) + (latestMonth.comments || 0) + (latestMonth.shares || 0);
    const prevTotalEngagement = (previousMonth.views || 0) + (previousMonth.likes || 0) + (previousMonth.comments || 0) + (previousMonth.shares || 0);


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

      {chartData.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <StatCard title="Revenue" value={latestMonth.revenue || 0} previousValue={previousMonth.revenue || 0} icon={DollarSign} format={(v) => `$${v.toLocaleString()}`} />
            <StatCard title="Followers" value={latestMonth.followers || 0} previousValue={previousMonth.followers || 0} icon={Users} />
            <StatCard title="Bookings" value={latestMonth.bookings || 0} previousValue={previousMonth.bookings || 0} icon={Calendar} />
            <StatCard title="Engagement" value={totalEngagement} previousValue={prevTotalEngagement} icon={BarChart2} />
          </div>
      )}
      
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
                <Select value={activeMetric} onValueChange={(value) => setActiveMetric(value as Metric)}>
                    <SelectTrigger className="w-[180px]">
                        <SelectValue placeholder="Select metric" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="bookings">Total Bookings</SelectItem>
                        <SelectItem value="revenue">Total Revenue</SelectItem>
                        <SelectItem value="followers">New Followers</SelectItem>
                        <SelectItem value="engagement">Engagement</SelectItem>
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
                    {activeMetric === 'engagement' ? (
                        <>
                            <Bar dataKey="views" fill="var(--color-views)" radius={4} stackId="a" />
                            <Bar dataKey="likes" fill="var(--color-likes)" radius={4} stackId="a" />
                            <Bar dataKey="comments" fill="var(--color-comments)" radius={4} stackId="a" />
                            <Bar dataKey="shares" fill="var(--color-shares)" radius={4} stackId="a" />
                        </>
                    ) : (
                        <Bar
                            dataKey={activeMetric}
                            fill={`var(--color-${activeMetric})`}
                            radius={4}
                        />
                    )}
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
