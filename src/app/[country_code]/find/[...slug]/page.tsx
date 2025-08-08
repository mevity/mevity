'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { practitioners, popularModalities, type Country, type State } from '@/lib/mock-data';
import { Star, ChevronRight } from 'lucide-react';
import { useParams, notFound } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useEffect, useState } from 'react';

// Helper to create URL-friendly slugs
const createSlug = (text: string) => {
    if (!text) return '';
    return text.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
};

// Helper to convert slugs back to title case
const toTitleCase = (str: string) => {
    if (!str) return '';
    return str.replace(/-/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
};

const findStateBySlug = (country: Country, stateSlug: string): State | undefined => {
    return country.states.find(s => createSlug(s.name) === stateSlug || s.code.toLowerCase() === stateSlug);
}

// Component for displaying a list of practitioners
function PractitionerResults({ title, countryCode }: { title: string, countryCode: string }) {
  // This is a placeholder. In a real app, you would filter practitioners
  // based on the location and modality from the URL.
  const filteredPractitioners = practitioners;

  return (
    <>
      <div className="mb-6">
        <Link href={`/${countryCode}/find?tab=locations`}>
            <p className="text-sm text-primary hover:underline">&larr; Back to all locations</p>
        </Link>
        <h1 className="text-3xl font-bold font-headline mt-2">
            {title}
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
    </>
  );
}


// Component for browsing cities and modalities within a state
function StateBrowsePage({ country, state }: { country: Country, state: State }) {
  const countryPath = `/${country.code}`;

  return (
    <>
      <div className="mb-6">
        <Link href={`${countryPath}/find?tab=locations`}>
          <p className="text-sm text-primary hover:underline">&larr; Back to all locations</p>
        </Link>
        <h1 className="text-3xl font-bold font-headline mt-2">
          Practitioners in {state.name}
        </h1>
        <p className="text-lg text-muted-foreground mt-1">
          Find the best practitioners for your needs by browsing cities or modalities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Browse by City</CardTitle>
            <CardDescription>Find practitioners in a specific city within {state.name}.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {state.cities.map(city => {
                const citySlug = createSlug(city.name);
                const stateSlug = state.code; // Use state code for slug
                const href = `${countryPath}/find/best/${stateSlug}/${citySlug}`;
                return (
                  <Link key={city.name} href={href}>
                    <p className="flex items-center justify-between text-muted-foreground hover:text-primary font-medium transition-colors py-2">
                      <span>{city.name}</span>
                      <ChevronRight className="h-4 w-4" />
                    </p>
                  </Link>
                )
              })}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Browse by Modality</CardTitle>
            <CardDescription>Find a specific type of practitioner available in {state.name}.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2">
              {popularModalities.map(modality => {
                const modalitySlug = createSlug(modality);
                const stateSlug = state.code; // Use state code for slug
                const href = `${countryPath}/find/${modalitySlug}/${stateSlug}/near-me`;
                return (
                  <Link key={modality} href={href}>
                    <p className="flex items-center justify-between text-muted-foreground hover:text-primary font-medium transition-colors py-2">
                      <span>{modality}</span>
                      <ChevronRight className="h-4 w-4" />
                    </p>
                  </Link>
                )
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}


export default function CatchAllFindPage() {
  const params = useParams();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);

  const slug = (params.slug as string[]) || [];
  const countryCode = params.country_code as string || 'us';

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
    return <div className="container mx-auto p-6 md:p-8">Loading...</div>;
  }
  
  if (!country) {
    return notFound();
  }
  
  // Scenario 1: /us/find/ca  (Just a state code)
  // Length of slug is 1, and it's a valid state code for the country.
  if (slug.length === 1) {
    const state = findStateBySlug(country, slug[0]);
    if (state) {
      return (
        <div className="container mx-auto p-6 md:p-8">
            <StateBrowsePage country={country} state={state} />
        </div>
      );
    }
  }

  // Scenario 2: /us/find/yoga or /us/find/yoga/ca or /us/find/yoga/ca/los-angeles
  // This is a practitioner search.
  const modalitySlug = slug[0] ? slug[0] : 'best';
  const stateSlug = slug[1] || '';
  const citySlug = slug[2] && slug[2] !== 'near-me' ? slug[2] : '';
  
  const state = findStateBySlug(country, stateSlug);
  
  const modality = toTitleCase(modalitySlug);
  const stateName = state ? state.name : toTitleCase(stateSlug);
  const cityName = toTitleCase(citySlug);

  let pageTitle = `${modality} Practitioners`;
  if (cityName && stateName) {
    pageTitle = `${modality} Practitioners in ${cityName}, ${stateName}`;
  } else if (stateName && modalitySlug !== 'best') {
    pageTitle = `${modality} Practitioners in ${stateName}`;
  } else if (stateName) {
     pageTitle = `Practitioners in ${stateName}`;
  } else if (modalitySlug !== 'best') {
     pageTitle = `${modality} Practitioners in ${country.name}`;
  }


  return (
    <div className="container mx-auto p-6 md:p-8">
      <PractitionerResults title={pageTitle} countryCode={countryCode} />
    </div>
  );
}
