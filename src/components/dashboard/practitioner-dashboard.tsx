
'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calendar, Users, BarChart2, Eye, FileText, Settings } from 'lucide-react';
import type { Practitioner } from '@/lib/mock-data';
import Link from 'next/link';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

type PractitionerDashboardProps = {
  practitioner: Practitioner;
};

const chartData = [
  { month: "January", desktop: 186 },
  { month: "February", desktop: 305 },
  { month: "March", desktop: 237 },
  { month: "April", desktop: 73 },
  { month: "May", desktop: 209 },
  { month: "June", desktop: 214 },
]

const chartConfig = {
  desktop: {
    label: "Desktop",
    color: "hsl(var(--primary))",
  },
}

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
        <StatCard title="Upcoming Bookings" value="12" icon={Calendar} description="+5 from last week" />
        <StatCard title="New Followers" value="+23" icon={Users} description="+10% this month" />
        <StatCard title="Profile Views" value="1.2k" icon={Eye} description="+201 since last month" />
        <StatCard title="Engagement Rate" value="5.2%" icon={BarChart2} description="Top 15% of practitioners" />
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
                    <CardTitle>Profile Views Over Time</CardTitle>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={chartConfig} className="h-[200px] w-full">
                        <BarChart accessibilityLayer data={chartData}>
                             <CartesianGrid vertical={false} />
                            <XAxis
                                dataKey="month"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                tickFormatter={(value) => value.slice(0, 3)}
                            />
                            <ChartTooltip content={<ChartTooltipContent />} />
                            <Bar dataKey="desktop" fill="var(--color-desktop)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="schedule" className="mt-6">
            <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-lg">
                <Calendar className="mx-auto h-12 w-12 mb-4" />
                <p className="mb-4">Full schedule management is coming soon.</p>
                <Button>Manage Availability</Button>
            </div>
        </TabsContent>
        <TabsContent value="content" className="mt-6">
            <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-lg">
                <FileText className="mx-auto h-12 w-12 mb-4" />
                <p className="mb-4">Content and post management features are on the way.</p>
                <Button>Create a New Post</Button>
            </div>
        </TabsContent>
        <TabsContent value="clients" className="mt-6">
            <div className="text-center text-muted-foreground py-16 border-2 border-dashed rounded-lg">
                <Users className="mx-auto h-12 w-12 mb-4" />
                <p className="mb-4">Your client list and management tools will be available here.</p>
            </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
