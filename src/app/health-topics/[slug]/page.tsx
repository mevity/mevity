

'use client';

import { useEffect, useState } from 'react';
import { useParams, notFound, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { practitioners, groups, events, courses, posts, type HealthTopic, type HealthTopicCategory } from '@/lib/mock-data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, Users } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import PostCard from '@/components/post-card';
import { useGroup } from '@/contexts/GroupContext';
import EventCard from '@/components/event-card';
import CourseCard from '@/components/course-card';
import EnrollmentDialog from '@/components/enrollment-dialog';
import type { Course } from '@/lib/mock-data';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '@/components/ui/skeleton';
import Head from 'next/head';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import React from 'react';
import PageContainer from '@/components/layout/page-container';

const createSlug = (text: string) => {
  if (!text) return '';
  return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
}

type EnrichedHealthTopicCategory = HealthTopicCategory & {
    id: string;
    topics: (HealthTopic & { slug: string })[];
};

export default function HealthTopicPage() {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;
    const { isMember, toggleJoin } = useGroup();
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [loading, setLoading] = useState(true);
    const [topic, setTopic] = useState<(HealthTopic & { slug: string }) | null>(null);
    const [category, setCategory] = useState<EnrichedHealthTopicCategory | null>(null);

    useEffect(() => {
        const fetchTopicData = async () => {
            if (!slug) return;
            setLoading(true);
            try {
                const querySnapshot = await getDocs(collection(db, 'health_topics'));
                const categoriesData = querySnapshot.docs.map(doc => ({
                    id: doc.id,
                    ...(doc.data() as HealthTopicCategory),
                    topics: doc.data().topics.map((t: HealthTopic) => ({...t, slug: createSlug(t.name)}))
                })) as EnrichedHealthTopicCategory[];

                let foundTopic: (HealthTopic & { slug: string }) | null = null;
                let foundCategory: EnrichedHealthTopicCategory | null = null;
                
                for (const cat of categoriesData) {
                    const topicFromCategory = cat.topics.find(t => t.slug === slug);
                    if (topicFromCategory) {
                        foundTopic = topicFromCategory;
                        foundCategory = cat;
                        break;
                    }
                }

                if (foundTopic) {
                    setTopic(foundTopic);
                    setCategory(foundCategory);
                } else {
                    router.push('/404');
                }

            } catch (error) {
                console.error("Error fetching health topic:", error);
                setTopic(null);
                setCategory(null);
            } finally {
                setLoading(false);
            }
        };

        fetchTopicData();
    }, [slug, router]);

    useEffect(() => {
        if (topic) {
            const pageTitle = `${topic.name} – Guidance, Support & Resources | Mevity`;
            document.title = pageTitle;
            
            let metaDesc = document.querySelector('meta[name="description"]');
            if (!metaDesc) {
                metaDesc = document.createElement('meta');
                metaDesc.setAttribute('name', 'description');
                document.head.appendChild(metaDesc);
            }
            metaDesc.setAttribute('content', topic.description);
        }
    }, [topic]);
    
    // For demonstration, we'll use a subset of the mock data
    const featuredPractitioners = practitioners.slice(0, 4);
    const relevantGroups = groups.slice(0, 3);
    const relevantEvents = events.slice(0, 2);
    const relevantCourses = courses.slice(0, 2);
    const relevantArticles = posts.slice(0, 3);

    const handleEnrollClick = (course: Course) => {
        setSelectedCourse(course);
    };

    if (loading) {
        return (
            <PageContainer className="space-y-8">
                <div className="text-center py-12 bg-muted/30 rounded-lg">
                    <Skeleton className="h-10 w-3/4 mx-auto" />
                    <Skeleton className="h-5 w-1/2 mx-auto mt-4" />
                    <Skeleton className="h-12 w-32 mx-auto mt-6" />
                </div>
                <Skeleton className="h-12 w-full" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <Skeleton className="h-96 w-full" />
                    <Skeleton className="h-96 w-full" />
                    <Skeleton className="h-96 w-full" />
                    <Skeleton className="h-96 w-full" />
                </div>
            </PageContainer>
        )
    }

    if (!topic || !category) {
        return null;
    }
    
    const topicName = topic.name;
    const relatedTopics = category?.topics.filter(t => t.slug !== slug).slice(0, 4) || [];

    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://mevity.com/"
            },
            {
            "@type": "ListItem",
            "position": 2,
            "name": "Health Topics",
            "item": "https://mevity.com/health-topics"
            },
            {
            "@type": "ListItem",
            "position": 3,
            "name": category.category,
            "item": `https://mevity.com/health-topics#${category.id}`
            },
            {
            "@type": "ListItem",
            "position": 4,
            "name": topic.name
            }
        ]
    };
     const webpageJsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `${topic.name} – Guidance, Support & Resources | Mevity`,
        "description": topic.description,
        "url": `https://mevity.com/health-topics/${topic.slug}`,
        "breadcrumb": {
            "@id": "#breadcrumb"
        }
    };

    return (
        <>
        <Head>
            <script type="application/ld+json" id="breadcrumb">
                {JSON.stringify(breadcrumbJsonLd)}
            </script>
            <script type="application/ld+json">
                {JSON.stringify(webpageJsonLd)}
            </script>
        </Head>
        <PageContainer>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold font-headline">{topicName}: Guidance, Support & Resources</h1>
                <Breadcrumb>
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/">Home</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbLink href="/health-topics">Health Topics</BreadcrumbLink>
                        </BreadcrumbItem>
                         <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbLink href={`/health-topics#${category.id}`}>{category.category}</BreadcrumbLink>
                        </BreadcrumbItem>
                        <BreadcrumbSeparator />
                        <BreadcrumbItem>
                            <BreadcrumbPage>{topic.name}</BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
            </div>
            {/* Hero Section */}
            <div className="text-center py-12 bg-muted/30 rounded-lg">
                <p className="text-primary font-semibold">{category.category}</p>
                <h1 className="text-4xl font-bold font-headline mt-2">{topicName}: Guidance, Support & Resources</h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                    {topic.description}
                </p>
                <Button className="mt-6">Follow Topic</Button>
            </div>

            {/* Main Content with Tabs */}
            <Tabs defaultValue="practitioners" className="mt-8">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-3 lg:grid-cols-5 h-auto flex-wrap">
                    <TabsTrigger value="practitioners">Practitioners</TabsTrigger>
                    <TabsTrigger value="groups">Groups</TabsTrigger>
                    <TabsTrigger value="events">Events</TabsTrigger>
                    <TabsTrigger value="courses">Courses</TabsTrigger>
                    <TabsTrigger value="articles">Articles</TabsTrigger>
                </TabsList>
                
                {/* Practitioners Section */}
                <TabsContent value="practitioners" className="mt-6">
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {featuredPractitioners.map((p) => (
                             <Card key={p.id} className="flex flex-col p-4">
                                <CardHeader className="items-center text-center">
                                <Avatar className="h-24 w-24 mb-4">
                                    <AvatarImage src={p.avatarUrl} alt={p.name} />
                                    <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <CardTitle>{p.name}</CardTitle>
                                <CardDescription>{p.specialty}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                <div className="flex justify-center items-center gap-4 mt-4 text-sm">
                                    <div className="text-center">
                                    <p className="font-bold">{p.followers.toLocaleString()}</p>
                                    <p className="text-muted-foreground">Followers</p>
                                    </div>
                                    <div className="text-center">
                                    <div className="flex items-center justify-center font-bold">
                                        {p.rating} <Star className="h-3 w-3 ml-1 fill-yellow-400 text-yellow-400" />
                                    </div>
                                    <p className="text-muted-foreground">Rating</p>
                                    </div>
                                </div>
                                </CardContent>
                                <div className="p-6 pt-0 flex items-center gap-2">
                                    <Link href={`/p/${p.username}`} passHref className="flex-1">
                                        <Button className="w-full rounded-full">View Profile</Button>
                                    </Link>
                                </div>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                {/* Groups Section */}
                <TabsContent value="groups" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {relevantGroups.map((group) => (
                           <Card key={group.id} className="flex flex-col">
                                <CardHeader className="p-0">
                                <div className="relative h-32 w-full">
                                    <Image
                                    src={group.coverImageUrl}
                                    alt={`${group.name} cover`}
                                    fill
                                    className="object-cover rounded-t-lg"
                                    data-ai-hint={group.imageHint}
                                    />
                                </div>
                                <div className="p-6">
                                    <CardTitle>{group.name}</CardTitle>
                                    <div className="flex items-center text-sm text-muted-foreground mt-2">
                                    <Users className="h-4 w-4 mr-2" />
                                    {group.memberCount.toLocaleString()} members
                                    </div>
                                </div>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                <p className="text-sm text-muted-foreground">{group.description}</p>
                                </CardContent>
                                <div className="p-6 pt-0 flex items-center gap-2">
                                <Link href={`/groups/${group.id}`} passHref className="flex-1">
                                    <Button className="w-full rounded-full">
                                    View Group
                                    </Button>
                                </Link>
                                <Button onClick={() => toggleJoin(group.id)} variant={isMember(group.id) ? 'default' : 'outline'} className="rounded-full">
                                    {isMember(group.id) ? 'Joined' : 'Join'}
                                </Button>
                                </div>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                {/* Events & Courses Section */}
                <TabsContent value="events" className="mt-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       {relevantEvents.map((event) => <EventCard key={event.id} event={event} />)}
                    </div>
                </TabsContent>
                
                 <TabsContent value="courses" className="mt-6">
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {relevantCourses.map((course) => <CourseCard key={course.id} course={course} onEnroll={() => handleEnrollClick(course)} />)}
                    </div>
                </TabsContent>

                {/* Articles Section */}
                <TabsContent value="articles" className="mt-6">
                    <div className="space-y-6 max-w-2xl mx-auto">
                        {relevantArticles.map(post => <PostCard key={post.id} post={post} />)}
                    </div>
                </TabsContent>
            </Tabs>
            
            <div className="mt-16">
                <h2 className="text-2xl font-bold font-headline mb-4">Related Topics</h2>
                <div className="flex flex-wrap gap-2">
                    {relatedTopics.map(topic => (
                        <Link key={topic.slug} href={`/health-topics/${topic.slug}`}>
                            <Button variant="outline">{topic.name}</Button>
                        </Link>
                    ))}
                </div>
            </div>

            {/* CTA Footer */}
            <div className="mt-16 py-12 bg-muted/30 rounded-lg text-center">
                <h2 className="text-2xl font-bold font-headline">Ready to take the next step?</h2>
                <p className="mt-2 text-muted-foreground">Find more support by connecting with a wellness practitioner today.</p>
                <div className="mt-6 flex justify-center gap-4">
                    <Button asChild>
                        <Link href="/us/find">Find a Practitioner</Link>
                    </Button>
                     <Button asChild variant="outline">
                        <Link href="/groups">Join Our Community</Link>
                    </Button>
                </div>
            </div>
             {selectedCourse && (
                <EnrollmentDialog
                    course={selectedCourse}
                    isOpen={!!selectedCourse}
                    onOpenChange={(isOpen) => {
                    if (!isOpen) {
                        setSelectedCourse(null);
                    }
                    }}
                />
            )}
        </PageContainer>
        </>
    );
}
