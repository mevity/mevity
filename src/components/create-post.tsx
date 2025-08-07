import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Button } from './ui/button';

export default function CreatePost() {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-4">
        <Avatar>
          <AvatarImage src="https://placehold.co/40x40" alt="Jane Doe" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <Button variant="outline" className="w-full justify-start text-muted-foreground font-normal">
          What's happening, Jane?
        </Button>
      </div>
    </Card>
  );
}
