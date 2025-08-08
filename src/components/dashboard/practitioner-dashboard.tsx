
'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Users, Eye, DollarSign, FileText } from 'lucide-react';
import type { Practitioner } from '@/lib/mock-data';
import Link from 'next/link';
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Area, AreaChart, CartesianGrid, XAxis } from 'recharts';

type PractitionerDashboardProps = {
  practitioner: Practitioner;
};

const chartData = [
  { month: "January", views: 186 },
  { month: "February", views: 305 },
  { month: "March", views: 237 },
  { month: "April", views: 280 },
  { month: "May", views: 209 },
  { month: "June", views: 214 },
]

const chartConfig = {
  views: {
    label: "Page Views",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;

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
  return (
    <div className="container mx-auto p-6 md:p-8">
       <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Practitioner Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back, {practitioner.name}! Here's what's happening with your practice.
          </p>
        </div>
        <Button asChild className="mt-4 md:mt-0">
          <Link href={`/p/${practitioner.username}`}>View Public Profile</Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatCard title="Total Revenue" value="$4,250" icon={DollarSign} description="+15% from last month" />
        <StatCard title="Total Followers" value={practitioner.followers.toLocaleString()} icon={Users} description="+23 since last week" />
        <StatCard title="Total Bookings" value="89" icon={Calendar} description="+5 from last month" />
        <StatCard title="Profile Views" value="1.2k" icon={Eye} description="+201 since last month" />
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
              <CardHeader>
                <CardTitle>Profile Performance</CardTitle>
                <CardDescription>
                  Showing total page views for the last 6 months
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={chartConfig}>
                  <AreaChart
                    accessibilityLayer
                    data={chartData}
                    margin={{
                      left: 12,
                      right: 12,
                    }}
                  >
                    <CartesianGrid vertical={false} />
                    <XAxis
                      dataKey="month"
                      tickLine={false}
                      axisLine={false}
                      tickMargin={8}
                      tickFormatter={(value) => value.slice(0, 3)}
                    />
                    <ChartTooltip
                      cursor={false}
                      content={<ChartTooltipContent indicator="dot" />}
                    />
                    <defs>
                        <linearGradient id="fillViews" x1="0" y1="0" x2="0" y2="1">
                        <stop
                            offset="5%"
                            stopColor="var(--color-views)"
                            stopOpacity={0.8}
                        />
                        <stop
                            offset="95%"
                            stopColor="var(--color-views)"
                            stopOpacity={0.1}
                        />
                        </linearGradient>
                    </defs>
                    <Area
                      dataKey="views"
                      type="natural"
                      fill="url(#fillViews)"
                      stroke="var(--color-views)"
                      stackId="a"
                    />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="schedule" className="mt-6">
            <Card className="flex flex-col h-full items-center justify-center py-16 bg-muted/50">
                <CardHeader>
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                        <Calendar className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-center">Schedule Management</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow pt-4 text-center text-muted-foreground">
                    <p className="mb-4">Full schedule and availability management is coming soon.</p>
                    <Button>Manage Availability</Button>
                </CardContent>
            </Card>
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
