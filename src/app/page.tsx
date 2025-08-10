

'use client';

import { useState, useEffect, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowRight, Filter, Search, User, ChevronDown, Flame, Menu, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useRouter } from 'next/navigation';
import { practitioners, allModalities, users } from '@/lib/mock-data';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetTrigger } from '@/components/ui/sheet';
import ExploreByCategory from '@/components/landing/explore-by-category';
import FeedPreview from '@/components/landing/feed-preview';
import PopularGroups from '@/components/landing/popular-groups';
import UpcomingEvents from '@/components/landing/upcoming-events';
import TrendingPractitioners from '@/components/landing/trending-practitioners';
import LandingFooter from '@/components/landing/landing-footer';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Logo from '@/components/layout/logo';

function LandingHeader() {
    return (
        <header className="relative z-10 bg-sidebar/80 backdrop-blur-sm">
            <div className="container mx-auto p-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <Logo className="w-24" />
                    </div>
                    <nav className="hidden md:flex items-center gap-2 text-base">
                        <Link href="/us/find" className="px-3 py-2 rounded-md text-foreground/80 hover:text-foreground transition-colors font-semibold">Find Practitioners</Link>
                        <Link href="/health-topics" className="px-3 py-2 rounded-md text-foreground/80 hover:text-foreground transition-colors font-semibold">Explore Health Topics</Link>
                        <Link href="#" className="px-3 py-2 rounded-md text-foreground/80 hover:text-foreground transition-colors font-semibold">Wellness Hub</Link>
                    </nav>
                    <div className="flex items-center gap-2">
                        <div className="hidden md:flex">
                             <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" className="flex items-center gap-2 rounded-full p-1 pr-3 h-10 border-muted-foreground/50 text-muted-foreground">
                                        <div className="bg-muted rounded-full p-2">
                                            <User className="h-5 w-5" />
                                        </div>
                                        <ChevronDown className="h-5 w-5" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent className="w-48" align="end">
                                    <DropdownMenuItem asChild>
                                        <Link href="/login">Sign In</Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/login">Sign Up</Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                       
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="md:hidden">
                                    <Menu className="h-5 w-5" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="right">
                                <SheetHeader>
                                  <SheetTitle>Menu</SheetTitle>
                                  <SheetDescription>
                                    Navigate through Mevity's features.
                                  </SheetDescription>
                                </SheetHeader>
                                <nav className="flex flex-col gap-4 text-lg mt-8">
                                    <Link href="/us/find" className="px-3 py-2 rounded-md text-foreground/80 hover:text-foreground transition-colors font-semibold">Find Practitioners</Link>
                                    <Link href="/health-topics" className="px-3 py-2 rounded-md text-foreground/80 hover:text-foreground transition-colors font-semibold">Explore Health Topics</Link>
                                    <Link href="#" className="px-3 py-2 rounded-md text-foreground/80 hover:text-foreground transition-colors font-semibold">Wellness Hub</Link>
                                     <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                             <Button variant="outline" className="w-full justify-start text-left mt-4">Sign In / Sign Up</Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent className="w-48" align="end">
                                            <DropdownMenuItem asChild>
                                                <Link href="/login">Sign In</Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild>
                                                <Link href="/login">Sign Up</Link>
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </nav>
                            </SheetContent>
                        </Sheet>
                    </div>
                </div>
            </div>
             <div className="border-b border-border/50"></div>
        </header>
    );
}

const createSlug = (text: string) => {
    return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
};

export default function LandingPage() {
    const router = useRouter();
    const [searchQuery, setSearchQuery] = useState('');
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);
    const heroUsers = users.slice(0, 5);

    const allSearchableTerms = useMemo(() => {
        const practitionerNames = practitioners.map(p => p.name);
        const practitionerSpecialties = [...new Set(practitioners.map(p => p.specialty))];
        const modalityNames = allModalities.map(m => m.name);
        return [...new Set([...practitionerNames, ...practitionerSpecialties, ...modalityNames])];
    }, []);

    useEffect(() => {
        if (searchQuery.length > 1) {
            const filteredSuggestions = allSearchableTerms
                .filter(term => term.toLowerCase().includes(searchQuery.toLowerCase()))
                .slice(0, 5); // Limit to 5 suggestions
            setSuggestions(filteredSuggestions);
            setIsSuggestionsOpen(filteredSuggestions.length > 0);
        } else {
            setSuggestions([]);
            setIsSuggestionsOpen(false);
        }
    }, [searchQuery, allSearchableTerms]);


    const handleSearch = (query?: string) => {
        const finalQuery = query || searchQuery;
        // For now, it will just navigate to the practitioners page.
        // In a real app, you'd pass the query: router.push(`/us/find?q=${finalQuery}`);
        router.push('/us/find');
        setIsSuggestionsOpen(false);
    };

    const handleSuggestionClick = (suggestion: string) => {
        setSearchQuery(suggestion);
        handleSearch(suggestion);
    }
    
    const popularHealthTopics = ["Stress & Anxiety", "Chronic Pain", "Sleep Support", "Weight Management", "Gut Health", "Hormone Balance"];

    return (
        <div className="bg-background">
            <LandingHeader />
             <div className="relative">
                <div className="absolute inset-0">
                    <Image
                        src="https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Platform%2FMevity%20Banner.jpg?alt=media&token=ded88333-aff0-4d8e-b625-8725147733d9"
                        alt="Woman smiling"
                        title="Woman smiling"
                        fill
                        className="object-cover"
                        data-ai-hint="woman smiling"
                    />
                    <div className="absolute inset-0 bg-black/30 z-0"></div>
                </div>
                <main className="relative z-10 py-16 md:py-24">
                    <div className="container mx-auto p-5 md:p-8 lg:p-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                        <div className="text-center md:text-left text-white">
                            <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                                The Global Community for Alternative & Holistic Wellness
                            </h1>
                            <p className="mt-4 text-md md:text-lg">
                                Discover trusted practitioners and wellness communities. Personalised feed, groups, events, and courses — all in one welcoming space.
                            </p>
                            <div className="mt-8 flex flex-col items-center md:items-start gap-4">
                                <Link href="/login">
                                     <Button size="lg" variant="outline" className="group border-white bg-white hover:bg-gray-100 text-foreground/80 hover:text-foreground dark:bg-accent dark:hover:bg-accent/90 dark:text-accent-foreground dark:hover:text-accent-foreground dark:border-accent font-semibold text-base w-full sm:w-auto">
                                        Join Our Community <ArrowRight className="ml-1 transition-transform duration-300 group-hover:translate-x-3" />
                                    </Button>
                                </Link>
                                <div className="flex items-center gap-3">
                                    <div className="flex -space-x-3">
                                        {heroUsers.map((user) => (
                                            <Avatar key={user.id} className="inline-block h-9 w-9 rounded-full ring-2 ring-background">
                                                <AvatarImage src={user.avatarUrl} alt={user.name} title={user.name} />
                                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                                            </Avatar>
                                        ))}
                                    </div>
                                    <p className="text-sm">Trusted by thousands worldwide</p>
                                </div>
                            </div>
                        </div>
                        <div className="w-full max-w-md justify-self-center md:justify-self-end">
                             <Popover open={isSuggestionsOpen} onOpenChange={setIsSuggestionsOpen}>
                                <PopoverTrigger asChild>
                                    <Card className="bg-background/95 backdrop-blur-sm shadow-2xl">
                                        <CardHeader>
                                            <CardTitle className="text-xl md:text-2xl text-left text-foreground font-headline">Find Practitioners Near You</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <form onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>
                                                <div className="relative flex-grow">
                                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                    <Input
                                                        placeholder="Search by practitioner, modality, or health topic"
                                                        className="pl-12 h-12 text-base bg-white dark:bg-input"
                                                        value={searchQuery}
                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                    />
                                                </div>
                                                <div className="mt-4 flex items-center justify-between">
                                                    <Button type="submit" variant="default" className="w-full">
                                                        Search
                                                    </Button>
                                                    <Button variant="ghost" className="text-foreground/80 gap-2 ml-4">
                                                        <Filter className="h-4 w-4"/> Filter
                                                    </Button>
                                                </div>
                                            </form>
                                            <div className="mt-4 pt-4 border-t border-border/50">
                                                <h4 className="text-sm font-semibold text-muted-foreground mb-2 flex items-center">
                                                    <Flame className="h-4 w-4 mr-1.5" />
                                                    Popular Health Topics
                                                </h4>
                                                <div className="flex flex-wrap gap-2">
                                                    {popularHealthTopics.map(topic => (
                                                        <Link key={topic} href={`/health-topics/${createSlug(topic)}`}>
                                                            <Button 
                                                                variant="outline" 
                                                                size="sm" 
                                                                className="text-muted-foreground bg-white hover:bg-accent/10 hover:text-muted-foreground hover:border-muted-foreground/50 dark:bg-background dark:hover:bg-accent/10 dark:hover:border-border h-auto py-1"
                                                            >
                                                                {topic}
                                                            </Button>
                                                        </Link>
                                                    ))}
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </PopoverTrigger>
                                <PopoverContent className="w-[var(--radix-popover-trigger-width)] p-1">
                                    <ul className="space-y-1">
                                        {suggestions.map((suggestion) => (
                                            <li key={suggestion}>
                                                <Button
                                                    variant="ghost"
                                                    className="w-full justify-start font-normal"
                                                    onClick={() => handleSuggestionClick(suggestion)}
                                                >
                                                    {suggestion}
                                                </Button>
                                            </li>
                                        ))}
                                    </ul>
                                </PopoverContent>
                             </Popover>
                        </div>
                    </div>
                </main>
            </div>
            <div className="py-12 md:py-20 bg-background">
                <div className="container mx-auto p-5 md:p-8 lg:p-10 space-y-12 md:space-y-20">
                    <ExploreByCategory />
                    <FeedPreview />
                    <PopularGroups />
                    <UpcomingEvents />
                    <TrendingPractitioners />
                </div>
            </div>
            <LandingFooter />
        </div>
    );
}
    
