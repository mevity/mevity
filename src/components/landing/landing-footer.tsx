
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

export default function LandingFooter() {
    const sections = {
        'Company': [
            { label: 'About', href: '#' },
            { label: 'Careers', href: '#' },
            { label: 'Press', href: '#' },
            { label: 'Blog', href: '#' },
        ],
        'Community': [
            { label: 'Guidelines', href: '#' },
            { label: 'Safety Center', href: '#' },
            { label: 'Pro-Bono Program', href: '#' },
        ],
        'For Practitioners': [
            { label: 'Why Mevity', href: '#' },
            { label: 'Pricing', href: '#' },
            { label: 'Resources', href: '#' },
            { label: 'Help Center', href: '#' },
        ],
    };

    return (
        <footer className="bg-muted text-muted-foreground">
            <div className="container mx-auto py-12 px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="lg:col-span-1">
                        <h3 className="text-lg font-semibold text-foreground">Stay up-to-date</h3>
                        <p className="mt-2 text-sm">Get the latest from Mevity, straight to your inbox.</p>
                        <div className="flex gap-2 mt-4">
                            <Input placeholder="Your email" className="bg-background"/>
                            <Button>Sign Up</Button>
                        </div>
                    </div>
                    <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-8">
                        {Object.entries(sections).map(([title, links]) => (
                            <div key={title}>
                                <h4 className="font-semibold text-foreground">{title}</h4>
                                <ul className="space-y-2 mt-4">
                                    {links.map(link => (
                                        <li key={link.label}>
                                            <Link href={link.href} className="text-sm hover:text-foreground transition-colors">
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="mt-12 border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm">
                    <div className="flex flex-col md:flex-row items-center gap-4">
                        <p className="font-logo text-2xl font-bold text-foreground">Mevity</p>
                        <p>&copy; {new Date().getFullYear()} Mevity. All rights reserved.</p>
                    </div>
                    <div className="flex gap-4 mt-4 md:mt-0">
                        <Link href="#" className="hover:text-foreground">Terms</Link>
                        <Link href="#" className="hover:text-foreground">Privacy</Link>
                        <Link href="#" className="hover:text-foreground">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
