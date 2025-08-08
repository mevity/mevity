
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { allModalities } from '@/lib/mock-data';
import { ArrowRight } from 'lucide-react';

export default function ExploreByCategory() {
    const categories = Array.from(new Set(allModalities.map(m => m.category))).slice(0, 5);
    const categoryData = categories.map(category => {
        const items = allModalities.filter(m => m.category === category);
        return {
            name: category,
            description: `Browse specialists, groups and events`,
            slug: category.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-'),
        };
    });

  return (
    <section>
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold font-headline">Explore by Category</h2>
            <Link href="/us/find" passHref>
                <Button variant="ghost" className="group">See all <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></Button>
            </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryData.map(category => (
                <Card key={category.slug}>
                    <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                            <div className="bg-primary/10 text-primary rounded-full h-3 w-3 mt-1.5 flex-shrink-0"></div>
                            <div>
                                <h3 className="font-semibold text-lg">{category.name}</h3>
                                <p className="text-muted-foreground mt-1">{category.description}</p>
                                <Link href={`/us/find`} passHref>
                                    <Button variant="outline" className="mt-4">
                                        Category
                                    </Button>
                                </Link>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
             <Card>
                <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                        <div className="bg-primary/10 text-primary rounded-full h-3 w-3 mt-1.5 flex-shrink-0"></div>
                        <div>
                            <h3 className="font-semibold text-lg">Holistic & Alt. Medicine</h3>
                            <p className="text-muted-foreground mt-1">Browse specialists, groups and events</p>
                            <Link href={`/us/find`} passHref>
                                <Button variant="outline" className="mt-4">
                                    Category
                                </Button>
                            </Link>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    </section>
  );
}
