
import { Card, CardContent } from '@/components/ui/card';
import type { Recommendation } from '@/lib/mock-data';
import { Star, Quote } from 'lucide-react';

type RecommendationCardProps = {
  recommendation: Recommendation;
};

export default function RecommendationCard({ recommendation }: RecommendationCardProps) {
  return (
    <Card className="h-full bg-muted/50 border-none shadow-none">
      <CardContent className="p-6 flex flex-col h-full">
        <Quote className="w-8 h-8 text-primary mb-4" />
        <p className="text-muted-foreground flex-grow">"{recommendation.content}"</p>
        <div className="mt-4">
          <div className="flex items-center mb-1">
            {Array(5).fill(0).map((_, i) => (
                <Star
                    key={i}
                    className={`h-5 w-5 ${
                    i < recommendation.rating ? 'text-yellow-400 fill-yellow-400' : 'text-muted-foreground/50'
                    }`}
                />
            ))}
          </div>
          <p className="font-semibold">{recommendation.author}</p>
        </div>
      </CardContent>
    </Card>
  );
}
