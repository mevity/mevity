
'use client';

import { useState, useEffect } from 'react';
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
import { MessageCircle, Heart, Share2, Bookmark } from 'lucide-react';
import type { Post, Comment } from '@/lib/mock-data';
import CommentSection from './comment-section';
import ParsedContent from './parsed-content';
import { cn } from '@/lib/utils';
import { useParams } from 'next/navigation';
import { useBookmark } from '@/contexts/BookmarkContext';

type PostCardProps = {
  post: Post;
  compact?: boolean;
};

export default function PostCard({ post, compact = false }: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [comments, setComments] = useState<Comment[]>(post.comments);
  const { isBookmarked, toggleBookmark } = useBookmark();

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };
  
  const handleNewComment = (newComment: Comment) => {
    setComments([...comments, newComment]);
  }

  const handleBookmark = () => {
    toggleBookmark(post.id);
  }

  const AuthorLink = ({ children, className }: { children: React.ReactNode, className?: string }) => {
    const href = post.author.role === 'practitioner' 
      ? `/p/${post.author.username}` 
      : `/user/${post.author.username}`;
    return <Link href={href} className={className}>{children}</Link>;
  }
    
  const formatCount = (num: number) => {
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const isTruncated = !isExpanded && !compact;

  return (
    <Card className={cn(compact && "flex flex-col h-full")}>
      <CardHeader>
        <div className="flex items-center gap-3">
          <AuthorLink>
            <Avatar>
              <AvatarImage src={post.author.avatarUrl} alt={post.author.name} />
              <AvatarFallback>
                {post.author.name.charAt(0)}
              </AvatarFallback>
            </Avatar>
          </AuthorLink>
          <div>
            <AuthorLink className="font-semibold hover:underline">
              {post.author.name}
            </AuthorLink>
            <p className="text-sm text-muted-foreground">{post.createdAt}</p>
          </div>
        </div>
      </CardHeader>
      <CardContent className={cn(compact && 'flex-grow flex flex-col', 'pb-4')}>
        <div 
          className={cn("whitespace-pre-wrap relative", isTruncated && "cursor-pointer")}
          onClick={() => isTruncated && setIsExpanded(true)}
        >
          <div className={cn(isTruncated && "line-clamp-2")}>
            <ParsedContent content={post.content} />
          </div>
          {isTruncated && (
            <div className="absolute bottom-0 left-0 h-full w-full bg-gradient-to-t from-card to-transparent"></div>
          )}
        </div>
        {post.imageUrl && (
            <div className="relative mt-4 w-full aspect-video overflow-hidden rounded-lg">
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
      <CardFooter className="flex justify-around border-t pt-4">
        <div className="flex flex-col items-center gap-1 text-center">
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-transparent" onClick={handleLike}>
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary text-foreground hover:text-primary-foreground">
              <Heart className={cn("h-5 w-5", isLiked && "fill-red-500 text-red-500")} />
            </div>
          </Button>
            <span className="text-sm font-semibold text-muted-foreground">{formatCount(likeCount)}</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-transparent" onClick={() => !compact && setShowComments(!showComments)}>
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary text-foreground hover:text-primary-foreground">
                <MessageCircle className="h-5 w-5" />
            </div>
          </Button>
             <span className="text-sm font-semibold text-muted-foreground">{formatCount(comments.length)}</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-transparent" onClick={handleBookmark}>
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary text-foreground hover:text-primary-foreground">
                <Bookmark className={cn("h-5 w-5", isBookmarked(post.id) && "fill-current")} />
            </div>
          </Button>
            <span className="text-sm font-semibold text-muted-foreground">{formatCount(7342)}</span>
        </div>
        <div className="flex flex-col items-center gap-1 text-center">
          <Button variant="ghost" size="icon" className="h-12 w-12 rounded-full hover:bg-transparent">
            <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center hover:bg-primary text-foreground hover:text-primary-foreground">
                <Share2 className="h-5 w-5" />
            </div>
          </Button>
            <span className="text-sm font-semibold text-muted-foreground">{formatCount(post.shares)}</span>
        </div>
      </CardFooter>
      {showComments && <CommentSection comments={comments} onNewComment={handleNewComment} />}
    </Card>
  );
}
