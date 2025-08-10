

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { users, posts, courses, events, reviews } from '@/lib/mock-data';
import Image from 'next/image';
import { notFound, useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Star, Plus, MessageCircle } from 'lucide-react';
import PostCard from '@/components/post-card';
import CourseCard from '@/components/course-card';
import EventCard from '@/components/event-card';
import BookingWidget from '@/components/booking-widget';
import type { Practitioner, Course } from '@/lib/mock-data';
import SimilarPractitioners from '@/components/find/similar-practitioners';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import ReviewCard from '@/components/find/review-card';
import WriteReviewDialog from '@/components/find/write-review-dialog';
import { useFollow } from '@/contexts/FollowContext';
import { Card, CardContent } from '@/components/ui/card';
import Head from 'next/head';
import EnrollmentDialog from '@/components/enrollment-dialog';
import PageContainer from '@/components/layout/page-container';
import { generatePractitionerSEO } from '@/lib/seo-utils';

export default function PractitionerProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const { isFollowing, toggleFollow } = useFollow();
  
  const practitioner = users.find(
    (p) => p.role === 'practitioner' && (p.username === username || p.id === username)
  ) as Practitioner | undefined;

  useEffect(() => {
    if (practitioner) {
      const { title, description } = generatePractitionerSEO(practitioner);
      document.title = title;
      
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', description);
    }
  }, [practitioner]);

  if (!practitioner) {
    notFound();
  }

  const practitionerPosts = posts.filter(
    (post) => post.author.username === practitioner.username
  );

  const handleEnrollClick = (course: Course) => {
    setSelectedCourse(course);
  };

  const generateStructuredData = () => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "HealthAndBeautyBusiness",
      "name": practitioner.name,
      "description": practitioner.bio,
      "image": practitioner.avatarUrl,
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": practitioner.rating.toString(),
        "reviewCount": reviews.length.toString()
      },
      "review": reviews.map(review => ({
        "@type": "Review",
        "author": {
          "@type": "Person",
          "name": review.author
        },
        "reviewRating": {
          "@type": "Rating",
          "ratingValue": review.rating.toString()
        },
        "reviewBody": review.content
      }))
    };
    return JSON.stringify(structuredData);
  }
  
  return (
    <>
      <Head>
        <script type="application/ld+json">
          {generateStructuredData()}
        </script>
      </Head>
      <PageContainer>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg shadow-sm p-6 md:p-8 flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] lg:grid-cols-[200px_1fr] items-start gap-6 md:gap-8 flex-grow">
                <div className="flex flex-col items-center gap-4 w-full">
                  <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden">
                    <Image 
                        src={practitioner.avatarUrl} 
                        alt={practitioner.name}
                        title={practitioner.name}
                        fill
                        className="object-cover"
                      />
                  </div>
                </div>
                <div className="text-center md:text-left">
                  <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <div>
                      <h1 className="text-2xl md:text-3xl font-bold font-headline">{practitioner.name}</h1>
                      <p className="text-md md:text-lg text-primary">{practitioner.singularSpecialty}</p>
                    </div>
                    <Button
                      onClick={() => toggleFollow(practitioner.id)}
                      variant={isFollowing(practitioner.id) ? 'outline' : 'default'}
                      className="w-full md:w-auto"
                    >
                      {!isFollowing(practitioner.id) && <Plus className="h-4 w-4 mr-2" />}
                      {isFollowing(practitioner.id) ? 'Following' : 'Follow'}
                    </Button>
                  </div>
                  <p className="mt-4 text-muted-foreground max-w-prose">{practitioner.bio}</p>
                  
                  {practitioner.healthTopics && (
                    <div className="mt-6">
                        <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider mb-3">Specialises in</h3>
                        <div className="flex flex-wrap gap-2">
                            {practitioner.healthTopics.map(topic => (
                                <Button key={topic} variant="secondary" size="sm" className="rounded-full cursor-default text-[#356a35] hover:text-[#356a35]">
                                    {topic}
                                </Button>
                            ))}
                        </div>
                    </div>
                  )}

                  {practitioner.certifications && (
                    <div className="mt-6">
                        <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-wider mb-3">Certifications</h3>
                        <ul className="list-disc list-inside text-muted-foreground space-y-1">
                            {practitioner.certifications.map(cert => (
                                <li key={cert}>{cert}</li>
                            ))}
                        </ul>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-6 md:mt-8 pt-6 border-t">
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-6">
                      <div className="text-center md:text-left">
                        <p className="font-bold text-lg">{practitioner.followers.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Followers</p>
                      </div>
                      <div className="text-center md:text-left">
                        <div className="flex items-center justify-center md:justify-start font-bold text-lg">
                          {practitioner.rating} <Star className="h-4 w-4 ml-1 fill-yellow-400 text-yellow-400" />
                        </div>
                        <p className="text-sm text-muted-foreground">Rating</p>
                      </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 w-full md:w-auto">
                      <Button asChild variant="outline" className="flex-1 md:flex-none">
                        <Link href="/messages">
                          <MessageCircle className="h-4 w-4 mr-2" />
                          Message
                        </Link>
                      </Button>
                      <Button onClick={() => setIsBookingOpen(true)} className="flex-1 md:flex-none bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground border border-transparent hover:border-input">Book a Session</Button>
                  </div>
              </div>
            </div>

            <Tabs defaultValue="posts" className="mt-8">
              <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:grid-cols-5">
                <TabsTrigger value="posts">Posts</TabsTrigger>
                <TabsTrigger value="about">About</TabsTrigger>
                <TabsTrigger value="courses">Courses</TabsTrigger>
                <TabsTrigger value="events">Events</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>
              <TabsContent value="posts" className="mt-6">
                <div className="space-y-6 max-w-2xl mx-auto">
                  {practitionerPosts.length > 0 ? (
                    practitionerPosts.map((post) => <PostCard key={post.id} post={post} />)
                  ) : (
                    <p className="text-center text-muted-foreground py-8">No posts yet.</p>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="about" className="mt-6">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="text-xl font-bold font-headline mb-4">About {practitioner.name}</h3>
                    <p className="text-muted-foreground whitespace-pre-wrap">{practitioner.bio}</p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="courses" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {courses.length > 0 ? (
                    courses.map((course) => (
                      <CourseCard key={course.id} course={course} onEnroll={() => handleEnrollClick(course)} />
                    ))
                  ) : (
                    <p className="text-center text-muted-foreground py-8 col-span-full">No courses available.</p>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="events" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {events.length > 0 ? (
                    events.map((event) => <EventCard key={event.id} event={event} />)
                  ) : (
                    <p className="text-center text-muted-foreground py-8 col-span-full">No events available.</p>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                 <Carousel
                  opts={{
                    align: 'start',
                  }}
                  className="w-full"
                >
                  <div className="flex flex-col md:flex-row justify-between items-center mb-4 gap-4">
                      <h2 className="text-2xl font-bold font-headline text-center md:text-left">What people are saying</h2>
                      <div className="flex items-center gap-2 w-full md:w-auto">
                          <Button variant="outline" onClick={() => setIsReviewDialogOpen(true)} className="flex-1 md:flex-none">Write a Review</Button>
                          <CarouselPrevious className="relative top-auto left-auto -translate-y-0" />
                          <CarouselNext className="relative top-auto right-auto -translate-y-0" />
                      </div>
                  </div>
                  <CarouselContent className="-ml-4">
                    {reviews.map((review) => (
                      <CarouselItem key={review.id} className="pl-4 md:basis-1/2">
                        <div className="h-full">
                          <ReviewCard review={review} />
                        </div>
                      </CarouselItem>
                    ))}
                  </CarouselContent>
                </Carousel>
              </TabsContent>
            </Tabs>
          </div>
          <aside className="space-y-6">
            <BookingWidget 
              practitioner={practitioner}
              isOpen={isBookingOpen}
              onOpenChange={setIsBookingOpen}
            />
            <SimilarPractitioners currentPractitionerId={practitioner.id} />
          </aside>
        </div>

         <WriteReviewDialog
          practitioner={practitioner}
          isOpen={isReviewDialogOpen}
          onOpenChange={setIsReviewDialogOpen}
        />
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

    
