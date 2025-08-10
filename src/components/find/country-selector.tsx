
'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Country } from '@/lib/mock-data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';

export default function CountrySelector() {
  const params = useParams();
  const router = useRouter();
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  
  const currentCountryCode = params.country_code as string;

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const countriesCollection = collection(db, 'countries');
        const countrySnapshot = await getDocs(countriesCollection);
        const countriesList = countrySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Country));
        setCountries(countriesList);
      } catch (error) {
        console.error("Error fetching countries:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  const currentCountry = countries.find((c) => c.code === currentCountryCode);

  const handleCountryChange = (newCountryCode: string) => {
    router.push(`/${newCountryCode}/find`);
  };

  if (loading) {
    return <Skeleton className="h-10 w-32" />;
  }

  if (!currentCountry) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <div className="relative w-[22px] h-[16px]">
            <Image src={currentCountry.flagUrl} alt={`${currentCountry.name} flag`} fill className="object-contain rounded-[3px]" />
          </div>
          <span>{currentCountry.name}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        {countries.map((country) => (
          <DropdownMenuItem
            key={country.code}
            onClick={() => handleCountryChange(country.code)}
          >
            <div className="flex items-center gap-2">
                <div className="relative w-[22px] h-[16px]">
                    <Image src={country.flagUrl} alt={`${country.name} flag`} fill className="object-contain rounded-[3px]" />
                </div>
                <span>{country.name}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
