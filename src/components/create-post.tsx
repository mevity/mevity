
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
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Image as ImageIcon,
  Video,
  BarChart3,
  Smile,
  Globe,
  Users,
  User,
  ChevronDown,
  Info,
  ChevronRight,
} from 'lucide-react';
import { groups } from '@/lib/mock-data';
import { Card } from '@/components/ui/card';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';

type Audience = 'anyone' | 'connections' | 'group';

function PostSettingsDialog({
  open,
  onOpenChange,
  audience,
  setAudience,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  audience: Audience;
  setAudience: (audience: Audience) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Post settings</DialogTitle>
        </DialogHeader>
        <div className="py-4 space-y-6">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12">
              <AvatarImage src="https://i.ibb.co/3kCbcC9/image.png" alt="Jane Doe" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-bold">Jane Doe</p>
              <p className="text-sm text-muted-foreground">Post to anyone</p>
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="font-semibold">Who can see your post?</h3>
            <div className="p-3 rounded-md border border-input flex items-center gap-2 text-sm">
                <Info className="h-4 w-4 text-muted-foreground" />
                <p className="text-muted-foreground">Your selection will be saved for future posts.</p>
            </div>
            <RadioGroup value={audience} onValueChange={(value) => setAudience(value as Audience)}>
              <Label className="flex items-center justify-between p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                  <div className='flex items-center gap-4'>
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <Globe className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="font-semibold">Anyone</p>
                        <p className="text-sm text-muted-foreground">Anyone on or off Mevity</p>
                    </div>
                  </div>
                <RadioGroupItem value="anyone" />
              </Label>
              <Label className="flex items-center justify-between p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                 <div className='flex items-center gap-4'>
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <User className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="font-semibold">Connections only</p>
                        <p className="text-sm text-muted-foreground">Your followers on Mevity</p>
                    </div>
                  </div>
                <RadioGroupItem value="connections" />
              </Label>
               <Label className="flex items-center justify-between p-3 rounded-md hover:bg-muted/50 cursor-pointer">
                 <div className='flex items-center gap-4'>
                    <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <Users className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="font-semibold">Group</p>
                    </div>
                  </div>
                <RadioGroupItem value="group" />
              </Label>
            </RadioGroup>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Back</Button>
          <Button onClick={() => onOpenChange(false)}>Done</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


export default function CreatePost() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [audience, setAudience] = useState<Audience>('anyone');

  const getAudienceText = () => {
    switch(audience) {
      case 'anyone': return 'Anyone';
      case 'connections': return 'Connections only';
      case 'group': return 'Group';
      default: return 'Anyone';
    }
  }

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Card className="p-4 cursor-pointer hover:bg-muted/50 transition-colors">
            <div className="flex items-center gap-4">
              <Avatar>
                <AvatarImage src="https://i.ibb.co/3kCbcC9/image.png" alt="Jane Doe" />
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
                  <AvatarImage src="https://i.ibb.co/3kCbcC9/image.png" alt="Jane Doe" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div>
                   <Button variant="ghost" className="p-1 h-auto" onClick={() => setIsSettingsOpen(true)}>
                    <DialogTitle className="text-base font-bold flex items-center gap-1">
                        Jane Doe <ChevronDown className="h-4 w-4" />
                    </DialogTitle>
                   </Button>
                  <p className="text-xs text-muted-foreground text-left">
                    Post to {getAudienceText()}
                  </p>
                </div>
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
              <Button onClick={() => setIsOpen(false)}>Post</Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <PostSettingsDialog 
        open={isSettingsOpen} 
        onOpenChange={setIsSettingsOpen} 
        audience={audience}
        setAudience={setAudience}
      />
    </>
  );
}
