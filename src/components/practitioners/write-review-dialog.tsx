
'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Star } from 'lucide-react';
import type { Practitioner } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

type WriteReviewDialogProps = {
  practitioner: Practitioner;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function WriteReviewDialog({ practitioner, isOpen, onOpenChange }: WriteReviewDialogProps) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const { toast } = useToast();

  const handleSubmit = () => {
    if (rating === 0) {
      toast({
        variant: 'destructive',
        title: 'Rating required',
        description: 'Please select a star rating before submitting.',
      });
      return;
    }
    // Handle review submission logic here
    console.log({
      practitionerId: practitioner.id,
      rating,
      reviewText,
    });
    toast({
      title: 'Review submitted!',
      description: 'Thank you for your feedback.',
    });
    onOpenChange(false);
  };
  
  const reset = () => {
      setRating(0);
      setHoverRating(0);
      setReviewText('');
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => {
        if (!open) {
            reset();
        }
        onOpenChange(open);
    }}>
      <DialogContent className="sm:max-w-md bg-white dark:bg-neutral-950 p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>Write a review for {practitioner.name}</DialogTitle>
          <DialogDescription>
            Share your experience to help others in the community.
          </DialogDescription>
        </DialogHeader>
        <div className="p-6 bg-muted/30">
            <div className="space-y-6">
                <div className="space-y-2">
                    <Label>Your Rating</Label>
                    <div className="flex items-center gap-1" onMouseLeave={() => setHoverRating(0)}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                        key={star}
                        className={cn(
                            'h-8 w-8 cursor-pointer',
                            (hoverRating >= star || rating >= star)
                            ? 'text-yellow-400 fill-yellow-400'
                            : 'text-muted-foreground/50'
                        )}
                        onMouseEnter={() => setHoverRating(star)}
                        onClick={() => setRating(star)}
                        />
                    ))}
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="review-text">Your Review</Label>
                    <Textarea
                    id="review-text"
                    placeholder={`What did you like or dislike about your experience with ${practitioner.name}?`}
                    value={reviewText}
                    onChange={(e) => setReviewText(e.target.value)}
                    className="min-h-32 bg-white dark:bg-neutral-900"
                    />
                </div>
            </div>
        </div>
        <DialogFooter className="p-6 pt-0">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit Review</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
