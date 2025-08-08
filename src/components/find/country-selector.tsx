
'use client';

import { useParams, useRouter } from 'next/navigation';
import { countries } from '@/lib/mock-data';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CountrySelector() {
  const params = useParams();
  const router = useRouter();
  const currentCountryCode = params.country_code as string;

  const currentCountry = countries.find((c) => c.code === currentCountryCode);

  const handleCountryChange = (newCountryCode: string) => {
    router.push(`/${newCountryCode}/find`);
  };

  if (!currentCountry) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="flex items-center gap-2">
          <Image
            src={currentCountry.flagUrl}
            alt={`${currentCountry.name} flag`}
            width={20}
            height={15}
            className="rounded-sm"
          />
          <span>{currentCountry.name}</span>
          <ChevronDown className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        {countries.map((country) => (
          <DropdownMenuItem
            key={country.code}
            onClick={() => handleCountryChange(country.code)}
            className="focus:bg-transparent focus:text-accent-foreground data-[highlighted]:bg-accent/50"
          >
            <div className="flex items-center gap-2">
                <Image
                src={country.flagUrl}
                alt={`${country.name} flag`}
                width={20}
                height={15}
                className="rounded-sm"
                />
                <span>{country.name}</span>
            </div>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
