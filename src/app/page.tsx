
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, Filter, MapPin, Search, LocateFixed, User, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';


function LandingHeader() {
    return (
        <header className="text-white bg-gradient-to-r from-black/60 to-transparent">
            <div className="container mx-auto p-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="text-2xl font-bold">
                            mevity
                        </Link>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-sm">
                        <Link href="/practitioners" className="hover:underline">Find Practitioners</Link>
                        <Link href="/groups" className="hover:underline">Community</Link>
                        <Link href="#" className="hover:underline">Wellness Hub</Link>
                    </nav>
                    <div className="flex items-center gap-2">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="flex items-center gap-2 rounded-full p-1 pl-2 pr-3 bg-black/20 hover:bg-black/40 h-10">
                                    <div className="bg-white rounded-full p-1">
                                        <User className="h-5 w-5 text-black" />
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
                </div>
                 <div className="mt-4 border-b border-white/20"></div>
            </div>
        </header>
    );
}

export default function LandingPage() {
    return (
        <div className="flex flex-col min-h-screen bg-[#F2F8F1]">
            <div className="relative">
                 <Image
                    src="https://i.ibb.co/3kCbcC9/image.png"
                    alt="Woman smiling"
                    layout="fill"
                    objectFit="cover"
                    className="z-0"
                    data-ai-hint="woman smiling"
                />
                 <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-0" />
                <div className="relative z-10">
                    <LandingHeader />
                    <main className="flex-1">
                        <section className="w-full flex items-center py-12 md:py-24">
                            <div className="container mx-auto p-4 md:px-6 grid md:grid-cols-2 gap-8 md:gap-12 items-center">
                                <div className="text-white max-w-lg text-center md:text-left">
                                    <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
                                        Transform Your Wellness Journey with Mevity
                                    </h1>
                                    <p className="mt-4 text-md md:text-lg">
                                        Join a supportive community and engage with trusted holistic wellness practitioners. Experience Mevity—built with care for your journey toward mindful growth.
                                    </p>
                                    <div className="mt-8">
                                        <Link href="/login">
                                            <Button size="lg" variant="outline" className="bg-white text-primary border-white hover:bg-gray-100">
                                                Join Our Community <ArrowRight className="ml-2" />
                                            </Button>
                                        </Link>
                                    </div>
                                </div>
                                <div className="w-full max-w-md justify-self-center md:justify-self-end">
                                    <Card className="bg-white/95 backdrop-blur-sm shadow-2xl">
                                        <CardHeader>
                                            <CardTitle className="text-xl md:text-2xl text-left text-foreground font-headline">Find Trusted Holistic & Wellness Practitioners Near You or Online</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="relative">
                                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                <Select>
                                                    <SelectTrigger className="pl-10">
                                                        <SelectValue placeholder="Start by typing practitioners..." />
                                                    </SelectTrigger>
                                                    <SelectContent>
                                                        <SelectItem value="yoga">Yoga</SelectItem>
                                                        <SelectItem value="meditation">Meditation</SelectItem>
                                                        <SelectItem value="herbal">Herbal Remedies</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </div>
                                            <div className="relative">
                                                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                                <Input placeholder="City, state or zip code" className="pl-10" />
                                                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8">
                                                    <LocateFixed className="h-5 w-5 text-muted-foreground" />
                                                </Button>
                                            </div>
                                            <div>
                                                <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                                                    <Filter className="mr-2 h-4 w-4" />
                                                    Show Advanced Filters
                                                </Button>
                                            </div>
                                            <Button className="w-full bg-primary hover:bg-primary/90" size="lg">
                                                FIND
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </section>
                    </main>
                </div>
            </div>
        </div>
    );
}
