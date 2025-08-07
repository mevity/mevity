
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  Image as ImageIcon,
  Video,
  BarChart3,
  Smile,
  Calendar,
  Eye,
} from 'lucide-react';
import { groups } from '@/lib/mock-data';
import { Card } from '@/components/ui/card';

export default function CreatePost() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Card className="p-4 cursor-pointer hover:bg-muted/50 transition-colors">
          <div className="flex items-center gap-4">
            <Avatar>
              <AvatarImage src="https://placehold.co/40x40.png" alt="Jane Doe" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="w-full text-left text-muted-foreground">
              What's happening, Jane?
            </div>
          </div>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src="https://placehold.co/40x40.png" alt="Jane Doe" />
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div>
                <DialogTitle className="text-base font-bold">Create Post</DialogTitle>
                <p className="text-xs text-muted-foreground">
                  {new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: 'numeric',
                  })}
                </p>
              </div>
            </div>
             <div className="flex items-center gap-2 text-muted-foreground">
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Calendar className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Eye className="h-5 w-5" />
                </Button>
            </div>
          </div>
        </DialogHeader>
        <div className="py-4 px-3 bg-card rounded-lg">
          <div className="space-y-2">
            <Input placeholder="Short title of this post" className="text-xl font-semibold border-none focus-visible:ring-0 px-2 bg-transparent" />
            <Textarea
              placeholder="What's happening, Jane?"
              className="min-h-32 border-none focus-visible:ring-0 px-2 bg-transparent"
            />
          </div>
        </div>
        <DialogFooter className="flex-col sm:flex-row sm:justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Button variant="ghost" size="icon" className="rounded-full">
            <ImageIcon className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
            <Video className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
            <BarChart3 className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full">
            <Smile className="h-5 w-5" />
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Posting in:</span>
              <Select defaultValue="feed">
                  <SelectTrigger className="w-[180px]">
                      <SelectValue placeholder="Select a space" />
                  </SelectTrigger>
                  <SelectContent>
                      <SelectItem value="feed">My Feed</SelectItem>
                      {groups.map(group => (
                          <SelectItem key={group.id} value={group.id}>
                              {group.name}
                          </SelectItem>
                      ))}
                  </SelectContent>
              </Select>
            </div>
            <Button onClick={() => setIsOpen(false)}>Post</Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
