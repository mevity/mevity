
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { MapPin, ChevronRight } from 'lucide-react';
import type { Country, State } from '@/lib/mock-data';
import { useParams, notFound } from 'next/navigation';
import { useEffect, useState } from 'react';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { Skeleton } from '../ui/skeleton';

const createSlug = (text: string) => {
  if (!text) return '';
  return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
};

export default function LocationList() {
  const params = useParams();
  const countryCode = params.country_code as string;
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!countryCode) return;

    const fetchCountryData = async () => {
      setLoading(true);
      try {
        const countryDocRef = doc(db, 'countries', countryCode);
        const countryDoc = await getDoc(countryDocRef);

        if (countryDoc.exists()) {
          setCountry(countryDoc.data() as Country);
        } else {
          setCountry(null);
        }
      } catch (error) {
        console.error("Error fetching country data:", error);
        setCountry(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCountryData();
  }, [countryCode]);

  if (loading) {
    return (
      <Card>
        <CardHeader className="bg-muted/30 p-8">
           <Skeleton className="h-10 w-3/4" />
           <Skeleton className="h-6 w-1/2 mt-2" />
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-4">
            {Array.from({ length: 20 }).map((_, i) => (
              <Skeleton key={i} className="h-8 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!country) {
    return notFound();
  }

  return (
    <Card>
      <CardHeader className="bg-muted/30 p-8">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-3xl font-bold font-headline">Find Practitioners by Location in {country.name}</CardTitle>
            <CardDescription className="max-w-2xl mt-2 text-base">
              Browse practitioners by state/region to find the perfect match near you.
            </CardDescription>
          </div>
          <div className="hidden lg:block">
            <MapPin className="h-24 w-24 text-primary/10" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-6 gap-y-2">
          {country.states.map((state) => (
            <div key={state.name}>
              <Link href={`/${country.code}/find/${createSlug(state.name)}`}>
                 <p className="flex items-center justify-between text-muted-foreground hover:text-primary font-medium transition-colors py-2">
                    <span>{state.name}</span>
                    <ChevronRight className="h-4 w-4" />
                 </p>
              </Link>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
