
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ArrowRight, ChevronDown, Filter, MapPin, Search, LocateFixed } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

function AustraliaFlag() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 72 48" fill="none">
            <g clipPath="url(#clip0_104_2434)">
                <path d="M72 0H0V48H72V0Z" fill="#00008B" />
                <path d="M0 0L36 24M36 0L0 24" stroke="white" strokeWidth="4.8" />
                <path d="M18 0V24M0 12H36" stroke="white" strokeWidth="3" />
                <path d="M18 0V24M0 12H36" stroke="#CF142B" strokeWidth="2" />
                <path d="M0 0L36 24M36 0L0 24" stroke="#CF142B" strokeWidth="1.2" />
                <path d="M51.6 8.4L51.6 8.4L54 6L51.6 3.6L49.2 6L51.6 8.4ZM42 15.6L42 15.6L44.4 13.2L42 10.8L39.6 13.2L42 15.6ZM61.2 15.6L61.2 15.6L63.6 13.2L61.2 10.8L58.8 13.2L61.2 15.6ZM51.6 22.8L51.6 22.8L54 20.4L51.6 18L49.2 20.4L51.6 22.8ZM51.6 37.2L51.6 37.2L54 34.8L51.6 32.4L49.2 34.8L51.6 37.2Z" fill="white" />
                <path d="M16.5 36L18 33L19.5 36L21 33L22.5 36H24L21 30L24 24H22.5L21 27L19.5 24L18 27L16.5 24H15L12 30L15 36H16.5Z" fill="transparent" />
            </g>
            <defs>
                <clipPath id="clip0_104_2434">
                    <rect width="72" height="48" fill="white" />
                </clipPath>
            </defs>
        </svg>
    )
}

function LandingHeader() {
    return (
        <header className="absolute top-0 left-0 right-0 z-10 text-white">
            <div className="container mx-auto p-4">
                <div className="flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="text-2xl font-bold">
                            mevity
                        </Link>
                        <div className="hidden md:flex items-center gap-2">
                            <AustraliaFlag />
                            <span>Australia</span>
                            <ChevronDown className="h-4 w-4" />
                        </div>
                    </div>
                    <nav className="hidden md:flex items-center gap-6 text-sm">
                        <Link href="/practitioners" className="hover:underline">Find Practitioners</Link>
                        <Link href="/groups" className="hover:underline">Community</Link>
                        <Link href="#" className="hover:underline">Wellness Hub</Link>
                    </nav>
                    <div className="flex items-center gap-2">
                        <Link href="/login">
                            <Button variant="ghost" className="text-white hover:bg-white/10 hover:text-white">Sign In</Button>
                        </Link>
                        <Link href="/login">
                            <Button className="bg-primary hover:bg-primary/90">Get Started</Button>
                        </Link>
                    </div>
                </div>
                 <div className="mt-4 border-b border-white/20"></div>
            </div>
        </header>
    );
}

export default function LandingPage() {
    return (
        <div className="relative flex flex-col min-h-screen bg-[#F2F8F1]">
            <LandingHeader />
            <main className="flex-1">
                <section className="relative w-full h-screen flex items-center">
                    <Image
                        src="https://i.ibb.co/3kCbcC9/image.png"
                        alt="Woman smiling"
                        layout="fill"
                        objectFit="cover"
                        className="z-0"
                        data-ai-hint="woman smiling"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent z-0" />
                    <div className="container mx-auto p-4 md:px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center">
                        <div className="text-white max-w-lg">
                            <h1 className="text-5xl font-bold tracking-tight md:text-6xl">
                                Transform Your Wellness Journey with Mevity
                            </h1>
                            <p className="mt-4 text-lg">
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
                        <div className="w-full max-w-md justify-self-end">
                            <Card className="bg-white/95 backdrop-blur-sm shadow-2xl">
                                <CardHeader>
                                    <CardTitle className="text-2xl text-center text-foreground font-headline">Find Trusted Holistic & Wellness Practitioners Near You or Online</CardTitle>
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
    );
}
