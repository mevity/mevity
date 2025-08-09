
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import type { Course } from '@/lib/mock-data';
import Image from 'next/image';

type EnrollmentDialogProps = {
  course: Course;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
};

export default function EnrollmentDialog({
  course,
  isOpen,
  onOpenChange,
}: EnrollmentDialogProps) {
  const { toast } = useToast();

  const handleConfirm = () => {
    // Here you would typically handle payment processing and enrollment logic
    console.log('Enrolling in course:', course.id);
    toast({
      title: 'Enrollment Successful!',
      description: `You have successfully enrolled in "${course.title}".`,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Confirm Enrollment</DialogTitle>
          <DialogDescription>
            You are about to enroll in the following course. Please confirm your
            selection.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4 space-y-4">
          <div className="flex items-center gap-4">
            <div className="relative h-24 w-24 flex-shrink-0">
              <Image
                src={course.imageUrl}
                alt={course.title}
                title={course.title}
                fill
                className="rounded-md object-cover"
              />
            </div>
            <div>
              <h3 className="font-semibold">{course.title}</h3>
              <p className="text-sm text-muted-foreground">
                {course.description}
              </p>
            </div>
          </div>
          <div className="p-4 bg-muted/50 rounded-lg space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-muted-foreground">Price</span>
              <span className="font-bold text-lg">
                ${course.price.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleConfirm}>Confirm & Enroll</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
