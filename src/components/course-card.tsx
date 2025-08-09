
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { Course } from '@/lib/mock-data';

type CourseCardProps = {
  course: Course;
  onEnroll: () => void;
};

export default function CourseCard({ course, onEnroll }: CourseCardProps) {
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
          <Image
            src={course.imageUrl}
            alt={course.title}
            title={course.title}
            fill
            className="object-cover"
            data-ai-hint={course.imageHint}
          />
        </div>
      </CardHeader>
      <CardContent className="flex-grow">
        <CardTitle className="text-lg mb-2">{course.title}</CardTitle>
        <p className="text-sm text-muted-foreground">{course.description}</p>
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <p className="text-lg font-bold text-primary">${course.price.toFixed(2)}</p>
        <Button onClick={onEnroll}>Enroll Now</Button>
      </CardFooter>
    </Card>
  );
}
