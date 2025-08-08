
'use client';

import { useState } from 'react';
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
import type { Practitioner } from '@/lib/mock-data';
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

export default function PractitionerProfilePage() {
  const params = useParams();
  const username = params.username as string;
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isReviewDialogOpen, setIsReviewDialogOpen] = useState(false);
  const { isFollowing, toggleFollow } = useFollow();
  
  const practitioner = users.find(
    (p) => p.role === 'practitioner' && (p.username === username || p.id === username)
  ) as Practitioner | undefined;

  if (!practitioner) {
    notFound();
  }

  const practitionerPosts = posts.filter(
    (post) => post.author.username === practitioner.username
  );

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
      <div className="container mx-auto p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-card rounded-lg shadow-sm p-8 flex flex-col">
              <div className="grid grid-cols-1 md:grid-cols-[150px_1fr] items-start gap-8 flex-grow">
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-full aspect-[3/4] rounded-lg overflow-hidden">
                    <Image 
                        src={practitioner.avatarUrl} 
                        alt={practitioner.name} 
                        fill
                        className="object-cover"
                      />
                  </div>
                </div>
                <div className="text-left">
                  <div className="flex justify-between items-start">
                    <div>
                      <h1 className="text-3xl font-bold font-headline">{practitioner.name}</h1>
                      <p className="text-lg text-primary">{practitioner.specialty}</p>
                    </div>
                    <Button
                      onClick={() => toggleFollow(practitioner.id)}
                      variant={isFollowing(practitioner.id) ? 'outline' : 'default'}
                      className="rounded-full"
                    >
                      {!isFollowing(practitioner.id) && <Plus className="h-4 w-4 mr-2" />}
                      {isFollowing(practitioner.id) ? 'Following' : 'Follow'}
                    </Button>
                  </div>
                  <p className="mt-2 text-muted-foreground max-w-prose">{practitioner.bio}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-4 mt-8 pt-6 border-t">
                  <div className="flex flex-wrap items-center gap-6">
                      <div className="text-left">
                        <p className="font-bold text-lg">{practitioner.followers.toLocaleString()}</p>
                        <p className="text-sm text-muted-foreground">Followers</p>
                      </div>
                      <div className="text-left">
                        <div className="flex items-center font-bold text-lg">
                          {practitioner.rating} <Star className="h-4 w-4 ml-1 fill-yellow-400 text-yellow-400" />
                        </div>
                        <p className="text-sm text-muted-foreground">Rating</p>
                      </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                      <Button variant="outline" className="rounded-full">
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Message
                      </Button>
                      <Button onClick={() => setIsBookingOpen(true)} className="rounded-full bg-accent text-accent-foreground hover:bg-primary hover:text-primary-foreground border border-transparent hover:border-input">Book a Session</Button>
                  </div>
              </div>
            </div>

            <Tabs defaultValue="posts" className="mt-8">
              <TabsList className="grid w-full grid-cols-5">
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
                    courses.map((course) => <CourseCard key={course.id} course={course} />)
                  ) : (
                    <p className="text-center text-muted-foreground py-8 col-span-full">No courses available.</p>
                  )}
                </div>
              </TabsContent>
              <TabsContent value="events" className="mt-6">
                <div className="text-center text-muted-foreground py-16">
                  <p>Events are coming soon!</p>
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="mt-6">
                 <Carousel
                  opts={{
                    align: 'start',
                  }}
                  className="w-full"
                >
                  <div className="flex justify-between items-center mb-4">
                      <h2 className="text-2xl font-bold font-headline">What people are saying</h2>
                      <div className="flex items-center gap-2">
                          <Button variant="outline" onClick={() => setIsReviewDialogOpen(true)} className="rounded-full">Write a Review</Button>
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
            <SimilarPractitioners currentPractitionerId={practitioner.id} />
          </aside>
        </div>

        <BookingWidget 
          practitioner={practitioner}
          isOpen={isBookingOpen}
          onOpenChange={setIsBookingOpen}
        />
         <WriteReviewDialog
          practitioner={practitioner}
          isOpen={isReviewDialogOpen}
          onOpenChange={setIsReviewDialogOpen}
        />
      </div>
    </>
  );
}
