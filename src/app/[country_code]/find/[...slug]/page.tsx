
'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { practitioners, countries } from '@/lib/mock-data';
import { Star } from 'lucide-react';
import { useParams, notFound } from 'next/navigation';
import type { State } from '@/lib/mock-data';

export default function PractitionerResultsPage() {
  const params = useParams();
  const slug = (params?.slug as string[]) || [];
  const countryCode = params.country_code as string || 'us';
  
  const toTitleCase = (str: string) => {
    if (!str) return '';
    return str.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
  }
  
  const createSlug = (text: string) => {
    if (!text) return '';
    return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
  };

  // URL structure: /{country_code}/find/{modality_slug}/{state_slug?}/{city_slug?}
  const modality = slug[0] ? toTitleCase(slug[0]) : 'Best';
  const stateSlug = slug[1] || '';
  const citySlug = slug[2] && slug[2] !== 'near-me' ? slug[2] : '';

  const country = countries.find(c => c.code === countryCode);

  if (!country) {
    return notFound();
  }

  const findStateBySlug = (slug: string): State | undefined => {
    if (!slug) return undefined;
    // The slug in the URL is a lowercase-dasherized version of the state name, not the state code.
    // e.g. "new-south-wales" for "New South Wales"
    return country?.states.find(s => createSlug(s.name) === slug);
  };

  const state: State | undefined = findStateBySlug(stateSlug);
  
  // If state is not found for a given stateSlug, it's a 404 unless it's a top-level modality search
  if (stateSlug && !state) {
      return notFound();
  }

  // This is a placeholder. In a real app, you would filter practitioners
  // based on the location and modality from the URL.
  const filteredPractitioners = practitioners;

  const stateName = state ? state.name : toTitleCase(stateSlug);
  const cityName = toTitleCase(citySlug);

  let pageTitle = `${modality} Practitioners`;
  if (cityName && stateName) {
    pageTitle = `${modality} Practitioners in ${cityName}, ${stateName}`;
  } else if (stateName && modality !== 'Best') {
    pageTitle = `${modality} Practitioners in ${stateName}`;
  } else if (stateName) {
     pageTitle = `Practitioners in ${stateName}`;
  }


  return (
    <div className="container mx-auto p-6 md:p-8">
      <div className="mb-6">
        <Link href={`/${countryCode}/find?tab=locations`}>
            <p className="text-sm text-primary hover:underline">&larr; Back to all locations</p>
        </Link>
        <h1 className="text-3xl font-bold font-headline mt-2">
            {pageTitle}
        </h1>
        <p className="text-lg text-muted-foreground mt-1">
            Find the best practitioners for your needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPractitioners.map((p) => (
          <Card key={p.id} className="flex flex-col p-4">
            <CardHeader className="items-center text-center">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={p.avatarUrl} alt={p.name} />
                <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle>{p.name}</CardTitle>
              <CardDescription>{p.specialty}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground text-sm text-center">
                {p.bio}
              </p>
              <div className="flex justify-center items-center gap-4 mt-4 text-sm">
                <div className="text-center">
                  <p className="font-bold">{p.followers.toLocaleString()}</p>
                  <p className="text-muted-foreground">Followers</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center font-bold">
                    {p.rating} <Star className="h-3 w-3 ml-1 fill-yellow-400 text-yellow-400" />
                  </div>
                  <p className="text-muted-foreground">Rating</p>
                </div>
              </div>
            </CardContent>
            <div className="p-6 pt-0 flex items-center gap-2">
              <Link href={`/p/${p.username}`} passHref className="flex-1">
                <Button className="w-full rounded-full">View Profile</Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
