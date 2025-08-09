
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
import type { Story } from '@/lib/mock-data';

type StoryCardProps = {
  story: Story;
};

export default function StoryCard({ story }: StoryCardProps) {
  return (
    <Card className="w-full h-full overflow-hidden rounded-lg cursor-pointer group">
      <div className="relative h-full">
        <Image
          src={story.imageUrl}
          alt={`Story by ${story.author.name}`}
          title={`Story by ${story.author.name}`}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          data-ai-hint={story.imageHint}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 p-3 text-white">
          <Avatar className="h-10 w-10 border-2 border-primary">
            <AvatarImage src={story.author.avatarUrl} alt={story.author.name} title={story.author.name} />
            <AvatarFallback>{story.author.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <p className="mt-2 text-sm font-semibold truncate">{story.author.name}</p>
        </div>
      </div>
    </Card>
  );
}
