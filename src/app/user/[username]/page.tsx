

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { users, posts, courses, events, members as allMembers } from '@/lib/mock-data';
import { notFound, useParams } from 'next/navigation';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Menubar,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarTrigger,
} from '@/components/ui/menubar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { UserPlus, UserCheck, Clock, Check, X, MessageSquare, Share2, MoreHorizontal, UserX, ShieldBan } from 'lucide-react';
import PostCard from '@/components/post-card';
import type { Member } from '@/lib/mock-data';
import { useFriend } from '@/contexts/FriendContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import PageContainer from '@/components/layout/page-container';

export default function MemberProfilePage() {
  const params = useParams();
  const username = params.username as string;
  
  const member = users.find(
    (u) => u.role === 'member' && u.username === username
  ) as Member | undefined;

  const { getFriendStatus, addFriend, acceptFriend, declineFriend, removeFriend, friends } = useFriend();

  if (!member) {
    notFound();
  }
  
  const friendStatus = getFriendStatus(member.id);
  const friendDetails = allMembers.filter(m => friends.includes(m.id));

  const memberPosts = posts.filter(
    (post) => post.author.username === member.username
  );
  
  const renderFriendButton = () => {
    switch (friendStatus) {
      case 'none':
        return <Button onClick={() => addFriend(member.id)}><UserPlus className="mr-2 h-4 w-4" /> Add Friend</Button>;
      case 'pending':
        return <Button variant="outline" disabled><Clock className="mr-2 h-4 w-4" /> Request Sent</Button>;
      case 'accepted':
        return <Button variant="outline" onClick={() => removeFriend(member.id)}><UserCheck className="mr-2 h-4 w-4" /> Friends</Button>;
      case 'declined':
         return <Button onClick={() => addFriend(member.id)}><UserPlus className="mr-2 h-4 w-4" /> Add Friend</Button>;
      default: // Handles incoming request for this demo
        return (
          <div className="flex gap-2">
            <Button onClick={() => acceptFriend(member.id)}><Check className="mr-2 h-4 w-4" /> Accept</Button>
            <Button variant="outline" onClick={() => declineFriend(member.id)}><X className="mr-2 h-4 w-4" /> Decline</Button>
          </div>
        );
    }
  }
  
    const renderFriendMenuBar = () => (
    <Menubar className="mt-6 border-none bg-transparent justify-center md:justify-start">
      <MenubarMenu>
        <Button asChild variant="default" className="mr-2">
          <Link href="/messages">
            <MessageSquare className="mr-2 h-4 w-4" /> Message
          </Link>
        </Button>
        <Button variant="outline" className="mr-2">
          <Share2 className="mr-2 h-4 w-4" /> Share Profile
        </Button>
        <MenubarTrigger asChild>
          <Button variant="outline" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </MenubarTrigger>
        <MenubarContent>
          {friendStatus === 'accepted' && (
            <>
              <MenubarItem onClick={() => removeFriend(member.id)}>
                <UserX className="mr-2 h-4 w-4" /> Remove Friend
              </MenubarItem>
              <MenubarSeparator />
            </>
          )}
          <MenubarItem className="text-destructive focus:text-destructive">
            <ShieldBan className="mr-2 h-4 w-4" /> Block
          </MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  );

  return (
    <PageContainer>
      <div className="bg-card rounded-lg shadow-sm p-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
          <Avatar className="h-36 w-36">
            <AvatarImage src={member.avatarUrl} alt={member.name} title={member.name} />
            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold font-headline">{member.name}</h1>
            <p className="mt-2 text-muted-foreground max-w-prose">{member.bio}</p>
            <div className="flex justify-center md:justify-start items-center gap-6 mt-4">
              <div className="text-center">
                <p className="font-bold text-lg">{friends.length}</p>
                <p className="text-sm text-muted-foreground">Friends</p>
              </div>
              {renderFriendButton()}
            </div>
          </div>
        </div>
      </div>
      
      {renderFriendMenuBar()}


      <Tabs defaultValue="posts" className="mt-8">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="posts">Posts</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
          <TabsTrigger value="friends">Friends</TabsTrigger>
        </TabsList>
        <TabsContent value="posts" className="mt-6">
          <div className="space-y-6 max-w-2xl mx-auto">
            {memberPosts.length > 0 ? (
              memberPosts.map((post) => <PostCard key={post.id} post={post} />)
            ) : (
              <p className="text-center text-muted-foreground py-8">No posts yet.</p>
            )}
          </div>
        </TabsContent>
        <TabsContent value="activity" className="mt-6">
           <div className="text-center text-muted-foreground py-16">
              <p>User activity will be shown here.</p>
            </div>
        </TabsContent>
        <TabsContent value="friends" className="mt-6">
          {friendDetails.length === 0 ? (
            <div className="text-center text-muted-foreground py-16">
              <p>Connect with other members to see their profiles here.</p>
              <Link href="/discover">
                <Button className="mt-4">Find Friends</Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {friendDetails.map((m) => (
                  <Card key={m.id} className="flex flex-col p-4">
                  <CardHeader className="items-center text-center">
                    <Avatar className="h-24 w-24 mb-4">
                      <AvatarImage src={m.avatarUrl} alt={m.name} title={m.name} />
                      <AvatarFallback>{m.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle>{m.name}</CardTitle>
                    <CardDescription>@{m.username}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground text-sm text-center">
                      {m.bio}
                    </p>
                  </CardContent>
                  <div className="p-6 pt-0 flex items-center gap-2">
                    <Link href={`/user/${m.username}`} passHref className="flex-1">
                      <Button className="w-full rounded-full">View Profile</Button>
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </PageContainer>
  );
}
