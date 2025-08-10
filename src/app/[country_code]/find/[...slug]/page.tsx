

'use client';

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { practitioners, type Country, type State, type Practitioner, allModalities, Modality } from '@/lib/mock-data';
import { Star } from 'lucide-react';
import { useParams, notFound, useRouter } from 'next/navigation';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useEffect, useState } from 'react';
import LocationList from '@/components/find/location-list';
import CityList from '@/components/find/city-list';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import React from 'react';
import Head from 'next/head';
import PractitionerCardSkeleton from '@/components/find/practitioner-card-skeleton';
import { generateDescription } from '@/lib/seo-utils';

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
    return country.states.find(s => createSlug(s.name) === stateSlug);
};

const findStateByCode = (country: Country, stateCode: string): State | undefined => {
    return country.states.find(s => s.code.toLowerCase() === stateCode.toLowerCase());
}

// Component for displaying a list of practitioners
function PractitionerResults({ title, loading }: { title: string, loading: boolean }) {
  // This is a placeholder. In a real app, you would filter practitioners
  // based on the location and modality from the URL.
  const filteredPractitioners = practitioners;
  const router = useRouter();

  const generateItemListStructuredData = (practitionersList: Practitioner[]) => {
    const itemListElement = practitionersList.map((p, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "HealthAndBeautyBusiness",
        "name": p.name,
        "url": `/p/${p.username}`,
        "image": p.avatarUrl,
        "description": p.bio,
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": p.rating.toString(),
          "reviewCount": "5" // Placeholder
        },
      }
    }));

    const structuredData = {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": itemListElement,
    };
    return JSON.stringify(structuredData);
  }

  return (
    <>
      <Head>
        <script type="application/ld+json">
          {generateItemListStructuredData(filteredPractitioners)}
        </script>
      </Head>
      <div className="mb-6">
        <h1 className="text-3xl font-bold font-headline mt-2">
            {title}
        </h1>
        <p className="text-lg text-muted-foreground mt-1">
            Find the best practitioners for your needs.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
            Array.from({ length: 6 }).map((_, i) => <PractitionerCardSkeleton key={i} />)
        ) : (
            filteredPractitioners.map((p) => (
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
            ))
        )}
      </div>
    </>
  );
}


export default function CatchAllFindPage() {
  const params = useParams();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [pageTitle, setPageTitle] = useState('');
  const [pageDescription, setPageDescription] = useState('');
  const [breadcrumbs, setBreadcrumbs] = useState<React.ReactNode[]>([]);
  
  const router = useRouter();

  const countryCode = params.country_code as string;
  const slug = Array.isArray(params.slug) ? params.slug : (params.slug ? [params.slug] : []);
  
  // In a real app, this would be fetched from Firestore
  const modalities: Modality[] = allModalities;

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

  useEffect(() => {
    if (!country) return;

    let newTitle = '';
    let newDescription = '';
    const newBreadcrumbs: React.ReactNode[] = [];

    const modalitySlug = slug[0];
    const locationSlug1 = slug[1];
    const locationSlug2 = slug[2];
    
    const modality = modalities.find(m => m.id === modalitySlug);
    const modalityName = modality?.name || toTitleCase(modalitySlug);
    
    // Base breadcrumbs
    newBreadcrumbs.push(
      <BreadcrumbItem key="find">
        <BreadcrumbLink href={`/${countryCode}/find`}>Find</BreadcrumbLink>
      </BreadcrumbItem>
    );

    if (slug.length === 1) { // Modality
      newTitle = `Find ${modalityName} in ${country.name} – Mevity`;
      if (modality) {
          newDescription = generateDescription({ modality: { name: modality.name, seo: modality.seo }, region: country.name });
      }
      newBreadcrumbs.push(<BreadcrumbSeparator key="sep1" />);
      newBreadcrumbs.push(<BreadcrumbItem key="modality"><BreadcrumbPage>{modalityName}</BreadcrumbPage></BreadcrumbItem>);
    } else if (slug.length === 2) { // State
      const state = findStateBySlug(country, locationSlug1);
      if (state && modality) {
        newTitle = `${modalityName} in ${state.name} – Mevity`;
        newDescription = generateDescription({ modality: { name: modality.name, seo: modality.seo }, region: state.name });
        newBreadcrumbs.push(<BreadcrumbSeparator key="sep1" />);
        newBreadcrumbs.push(<BreadcrumbItem key="modality"><BreadcrumbLink href={`/${countryCode}/find/${modalitySlug}`}>{modalityName}</BreadcrumbLink></BreadcrumbItem>);
        newBreadcrumbs.push(<BreadcrumbSeparator key="sep2" />);
        newBreadcrumbs.push(<BreadcrumbItem key="state"><BreadcrumbPage>{state.name}</BreadcrumbPage></BreadcrumbItem>);
      }
    } else if (slug.length === 3) { // City
      const state = findStateByCode(country, locationSlug1);
      const cityName = toTitleCase(locationSlug2);
      if (state && modality) {
        newTitle = `${modalityName} in ${cityName}, ${state.name} – Mevity`;
        newDescription = generateDescription({ modality: { name: modality.name, seo: modality.seo }, city: cityName, region: state.name });
        newBreadcrumbs.push(<BreadcrumbSeparator key="sep1" />);
        newBreadcrumbs.push(<BreadcrumbItem key="modality"><BreadcrumbLink href={`/${countryCode}/find/${modalitySlug}`}>{modalityName}</BreadcrumbLink></BreadcrumbItem>);
        newBreadcrumbs.push(<BreadcrumbSeparator key="sep2" />);
        newBreadcrumbs.push(<BreadcrumbItem key="state"><BreadcrumbLink href={`/${countryCode}/find/${modalitySlug}/${createSlug(state.name)}`}>{state.name}</BreadcrumbLink></BreadcrumbItem>);
        newBreadcrumbs.push(<BreadcrumbSeparator key="sep3" />);
        newBreadcrumbs.push(<BreadcrumbItem key="city"><BreadcrumbPage>{cityName}</BreadcrumbPage></BreadcrumbItem>);
      }
    }

    if (newTitle) setPageTitle(newTitle);
    if (newDescription) setPageDescription(newDescription);
    if (newBreadcrumbs.length > 0) setBreadcrumbs(newBreadcrumbs);
  }, [country, slug, countryCode, modalities]);

  useEffect(() => {
      if (typeof document !== 'undefined') {
        if (pageTitle) {
            document.title = pageTitle;
        }
        if (pageDescription) {
            let metaDesc = document.querySelector('meta[name="description"]');
            if (!metaDesc) {
                metaDesc = document.createElement('meta');
                metaDesc.setAttribute('name', 'description');
                document.head.appendChild(metaDesc);
            }
            metaDesc.setAttribute('content', pageDescription);
        }
      }
  }, [pageTitle, pageDescription]);

  const RenderBreadcrumbs = () => (
    <Breadcrumb>
        <BreadcrumbList>
            <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            {breadcrumbs}
        </BreadcrumbList>
    </Breadcrumb>
  );

  if (loading && !country) {
    return (
        <div className="container mx-auto p-5 md:p-8 lg:p-10">
            <div className="h-16" />
            <div className="pb-8">
                <LocationList country={null} modality={{name: 'practitioners', slug: ''}} />
            </div>
        </div>
    );
  }
  
  if (!country) {
    return notFound();
  }
  
  const modalitySlug = slug[0];
  const locationSlug1 = slug[1];
  const locationSlug2 = slug[2];
  const modality = modalities.find(m => m.id === modalitySlug);
  const modalityName = modality?.name || toTitleCase(modalitySlug);

  // Scenario 1: /us/find/yoga (Modality only)
  // Shows list of states/regions for that modality
  if (slug.length === 1) {
    return (
        <div className="container mx-auto p-5 md:p-8 lg:p-10">
             <div className="flex justify-between items-center h-16">
                <Link href={`/${countryCode}/find`}>
                    <p className="text-sm text-muted-foreground hover:text-foreground">&larr; Back to all modalities</p>
                </Link>
                <RenderBreadcrumbs />
            </div>
            <div className="pb-8">
                <LocationList country={country} modality={{ name: modalityName, slug: modalitySlug }} />
            </div>
        </div>
    );
  }
  
  const state = slug.length === 2 ? findStateBySlug(country, locationSlug1) : findStateByCode(country, locationSlug1);
  
  const getBackLink = () => {
    if (slug.length === 2) { // state page
        return {
            text: `← Back to all modalities`,
            url: `/${countryCode}/find`
        }
    }
     if (slug.length === 3 && state) { // city page
         return {
            text: `← Back to ${modalityName} in ${state.name}`,
            url: `/${countryCode}/find/${modalitySlug}/${createSlug(state.name)}`
        }
    }
    // practitioner results page
    return {
        text: `← Back to ${modalityName}`,
        url: `/${countryCode}/find/${modalitySlug}`
    }
  }

  const { text: backLinkText, url: backLinkUrl } = getBackLink();
  

  // Scenario 2: /us/find/yoga/california (Modality and State SLUG)
  // Shows list of cities for that state/modality
  if (slug.length === 2) {
    if (state) {
      return (
        <div className="container mx-auto p-5 md:p-8 lg:p-10">
            <div className="flex justify-between items-center h-16">
                 <Link href={backLinkUrl} className="text-sm text-muted-foreground hover:text-foreground no-underline">
                    {backLinkText}
                </Link>
                <RenderBreadcrumbs />
            </div>
             <div className="pb-8">
                <CityList countryCode={country.code} state={state} modality={{ name: modalityName, slug: modalitySlug }} />
            </div>
        </div>
       )
    } else {
        return notFound();
    }
  }

  // Scenario 3: /us/find/yoga/ca/los-angeles (Modality, State CODE, City)
  // Shows practitioner results
  if (slug.length === 3) {
    if (!state) {
        return notFound();
    }
    const stateName = state.name;
    const cityName = toTitleCase(locationSlug2);
    const title = `${modalityName} in ${cityName}, ${stateName}`;

    return (
        <div className="container mx-auto p-5 md:p-8 lg:p-10">
             <div className="flex justify-between items-center h-16">
                <Link href={backLinkUrl} className="text-sm text-muted-foreground hover:text-foreground no-underline">
                    {backLinkText}
                </Link>
                <RenderBreadcrumbs />
            </div>
            <div className="pb-8">
                <PractitionerResults title={title} loading={loading} />
            </div>
        </div>
    );
  }
  
  // Fallback for any other slug combination
  return notFound();
}
