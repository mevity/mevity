
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { MessageCircle, Heart, Share2 } from 'lucide-react';
import type { Post } from '@/lib/mock-data';
import CommentSection from './comment-section';
import ParsedContent from './parsed-content';

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);

  const AuthorLink = post.author.practitionerId
    ? Link
    : ({ children }: { children: React.ReactNode }) => <>{children}</>;
  const authorHref = post.author.practitionerId
    ? `/practitioners/${post.author.practitionerId}`
    : '#';

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <AuthorLink href={authorHref}>
            <Avatar>
              <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
              <AvatarFallback>
                {post.author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </AuthorLink>
          <div>
            <AuthorLink href={authorHref}>
              <p className="font-semibold hover:underline">{post.author.name}</p>
            </AuthorLink>
            <p className="text-sm text-muted-foreground">{post.createdAt}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="mb-4 whitespace-pre-wrap">
          <ParsedContent content={post.content} />
        </div>
        {post.imageUrl && (
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={post.imageUrl}
              alt="Post image"
              fill
              className="object-cover"
              data-ai-hint={post.imageHint}
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between border-t pt-4">
        <Button variant="ghost" size="sm">
          <Heart className="mr-2 h-4 w-4" /> {post.likes}
        </Button>
        <Button variant="ghost" size="sm" onClick={() => setShowComments(!showComments)}>
          <MessageCircle className="mr-2 h-4 w-4" /> {post.comments.length}
        </Button>
        <Button variant="ghost" size="sm">
          <Share2 className="mr-2 h-4 w-4" /> {post.shares}
        </Button>
      </CardFooter>
      {showComments && <CommentSection comments={post.comments} />}
    </Card>
  );
}
