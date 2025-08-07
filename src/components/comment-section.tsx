
'use client';

import { useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import type { Comment } from '@/lib/mock-data';

type CommentSectionProps = {
  comments: Comment[];
};

export default function CommentSection({ comments: initialComments }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');

  const handlePostComment = () => {
    if (newComment.trim()) {
      const newCommentData: Comment = {
        id: `c${Date.now()}`,
        author: {
          name: 'Jane Doe', // This would be the current logged-in user
          avatarUrl: 'https://i.ibb.co/3kCbcC9/image.png',
        },
        content: newComment.trim(),
        createdAt: 'Just now',
      };
      setComments([...comments, newCommentData]);
      setNewComment('');
    }
  };

  return (
    <div className="p-6 pt-0">
      <Separator className="my-4" />
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="flex items-start gap-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={comment.author.avatarUrl} alt={comment.author.name} />
              <AvatarFallback>{comment.author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="bg-muted/50 rounded-lg px-3 py-2">
                <p className="text-sm font-semibold">{comment.author.name}</p>
                <p className="text-sm">{comment.content}</p>
              </div>
              <p className="text-xs text-muted-foreground mt-1">{comment.createdAt}</p>
            </div>
          </div>
        ))}

        <div className="flex items-center gap-3 pt-4">
          <Avatar className="h-8 w-8">
            <AvatarImage src="https://i.ibb.co/3kCbcC9/image.png" alt="Jane Doe" />
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <Input
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a comment..."
            className="flex-1"
            onKeyDown={(e) => e.key === 'Enter' && handlePostComment()}
          />
          <Button onClick={handlePostComment} size="sm">Post</Button>
        </div>
      </div>
    </div>
  );
}
