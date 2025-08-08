
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function PractitionerCardSkeleton() {
  return (
    <Card className="flex flex-col p-4">
      <CardHeader className="items-center text-center">
        <Skeleton className="h-24 w-24 rounded-full mb-4" />
        <Skeleton className="h-6 w-3/4" />
        <Skeleton className="h-4 w-1/2 mt-1" />
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
        </div>
        <div className="flex justify-center items-center gap-4 mt-4">
            <div className="text-center space-y-1">
                <Skeleton className="h-5 w-12" />
                <Skeleton className="h-4 w-16" />
            </div>
            <div className="text-center space-y-1">
                <Skeleton className="h-5 w-12" />
                <Skeleton className="h-4 w-12" />
            </div>
        </div>
      </CardContent>
      <div className="p-6 pt-0 flex items-center">
        <Skeleton className="h-10 w-full rounded-full" />
      </div>
    </Card>
  );
}
