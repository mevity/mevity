
'use client';

import { locations } from '@/lib/mock-data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Link from 'next/link';
import { MapPin } from 'lucide-react';

export default function LocationList() {
  const createSlug = (text: string) => {
    return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
  };

  return (
    <Card>
      <CardHeader className="bg-muted/30 p-8">
        <div className="flex items-center justify-between">
            <div>
                <CardTitle className="text-3xl font-bold font-headline">Find Practitioners by Location</CardTitle>
                <CardDescription className="max-w-2xl mt-2 text-base">
                Browse practitioners by country, state, or city to find the perfect match near you.
                </CardDescription>
            </div>
            <div className="hidden lg:block">
                <MapPin className="h-24 w-24 text-primary/10" />
            </div>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <Accordion type="multiple" className="w-full">
          {locations.map((country) => (
            <AccordionItem key={country.country} value={country.country}>
              <AccordionTrigger className="text-xl font-bold font-headline">
                {country.country}
              </AccordionTrigger>
              <AccordionContent>
                <Accordion type="multiple" className="space-y-2">
                  {country.regions.map((region) => (
                    <AccordionItem key={region.name} value={region.name} className="border rounded-md px-4">
                      <AccordionTrigger>{region.name}</AccordionTrigger>
                      <AccordionContent className="pt-2">
                        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                          {region.cities.map((city) => (
                            <li key={city}>
                              <Link
                                href={`/find/location/${createSlug(city)}`}
                                className="block py-2 px-3 text-muted-foreground rounded-md hover:bg-muted/50 hover:text-foreground transition-colors"
                              >
                                {city}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
