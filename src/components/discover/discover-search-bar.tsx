
'use client';

import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { practitioners } from '@/lib/mock-data';

const contentTypes = ['All', 'Articles', 'Videos', 'Events', 'Courses'];
const topics = ['Gut Health', 'Stress & Anxiety', 'Sleep Support', 'Hormone Balance', 'Chronic Pain', 'Nutrition'];

export default function DiscoverSearchBar() {
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);

  const handleTopicChange = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  return (
    <div className="bg-card p-4 md:p-6 rounded-lg shadow-sm">
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          placeholder="Search by topic, practitioner, or keyword"
          className="pl-12 h-12 text-base"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:flex md:flex-row gap-2">
        <Select defaultValue="all">
          <SelectTrigger className="h-10">
            <SelectValue placeholder="Content Type" />
          </SelectTrigger>
          <SelectContent>
            {contentTypes.map((type) => (
              <SelectItem key={type} value={type.toLowerCase()}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select>
          <SelectTrigger className="h-10">
            <SelectValue placeholder="Practitioner Type" />
          </SelectTrigger>
          <SelectContent>
            {[...new Set(practitioners.map(p => p.specialty))].map((type) => (
              <SelectItem key={type} value={type.toLowerCase().replace(' & ', '-').replace(' ', '-')}>
                {type}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="h-10 justify-start font-normal text-muted-foreground">
                <SlidersHorizontal className="mr-2 h-4 w-4" />
                Topics
                {selectedTopics.length > 0 && <span className="ml-2 inline-flex items-center justify-center rounded-full bg-primary px-2 py-0.5 text-xs font-semibold text-primary-foreground">{selectedTopics.length}</span>}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-64 p-4" align="start">
            <div className="space-y-4">
                <h4 className="font-medium text-sm">Filter by Topic</h4>
                <div className="space-y-2">
                    {topics.map((topic) => (
                        <div key={topic} className="flex items-center space-x-2">
                            <Checkbox
                                id={`topic-${topic}`}
                                checked={selectedTopics.includes(topic)}
                                onCheckedChange={() => handleTopicChange(topic)}
                            />
                            <Label htmlFor={`topic-${topic}`} className="font-normal">{topic}</Label>
                        </div>
                    ))}
                </div>
            </div>
          </PopoverContent>
        </Popover>

        <Button className="h-10 flex-shrink-0">Search</Button>
        <Button variant="ghost" className="h-10 flex-shrink-0 text-sm">
          Reset
        </Button>
      </div>
    </div>
  );
}
