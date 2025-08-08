
import { NextResponse } from 'next/server';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { State } from '@/lib/mock-data';

const canadianProvinces: State[] = [
  {
    name: 'Ontario',
    code: 'ON',
    cities: [
      { name: 'Toronto' },
      { name: 'Ottawa' },
      { name: 'Mississauga' },
      { name: 'Brampton' },
      { name: 'Hamilton' },
      { name: 'London' },
      { name: 'Markham' },
      { name: 'Vaughan' },
      { name: 'Kitchener' },
      { name: 'Windsor' },
    ],
  },
  {
    name: 'Quebec',
    code: 'QC',
    cities: [
      { name: 'Montreal' },
      { name: 'Quebec City' },
      { name: 'Laval' },
      { name: 'Gatineau' },
      { name: 'Longueuil' },
      { name: 'Sherbrooke' },
      { name: 'Saguenay' },
      { name: 'Lévis' },
      { name: 'Trois-Rivières' },
    ],
  },
  {
    name: 'British Columbia',
    code: 'BC',
    cities: [
      { name: 'Vancouver' },
      { name: 'Surrey' },
      { name: 'Burnaby' },
      { name: 'Richmond' },
      { name: 'Abbotsford' },
      { name: 'Coquitlam' },
      { name: 'Kelowna' },
      { name: 'Langley' },
      { name: 'Saanich' },
      { name: 'Victoria' },
    ],
  },
  {
    name: 'Alberta',
    code: 'AB',
    cities: [
      { name: 'Calgary' },
      { name: 'Edmonton' },
      { name: 'Red Deer' },
      { name: 'Lethbridge' },
      { name: 'St. Albert' },
      { name: 'Medicine Hat' },
      { name: 'Grande Prairie' },
      { name: 'Airdrie' },
    ],
  },
  {
    name: 'Manitoba',
    code: 'MB',
    cities: [
      { name: 'Winnipeg' },
      { name: 'Brandon' },
      { name: 'Steinbach' },
      { name: 'Thompson' },
    ],
  },
  {
    name: 'Saskatchewan',
    code: 'SK',
    cities: [
      { name: 'Saskatoon' },
      { name: 'Regina' },
      { name: 'Prince Albert' },
      { name: 'Moose Jaw' },
    ],
  },
  {
    name: 'Nova Scotia',
    code: 'NS',
    cities: [
      { name: 'Halifax' },
      { name: 'Sydney' },
      { name: 'Truro' },
      { name: 'New Glasgow' },
    ],
  },
  {
    name: 'New Brunswick',
    code: 'NB',
    cities: [
      { name: 'Moncton' },
      { name: 'Saint John' },
      { name: 'Fredericton' },
    ],
  },
  {
    name: 'Newfoundland and Labrador',
    code: 'NL',
    cities: [
      { name: "St. John's" },
      { name: 'Conception Bay South' },
      { name: 'Mount Pearl' },
      { name: 'Corner Brook' },
    ],
  },
  {
    name: 'Prince Edward Island',
    code: 'PE',
    cities: [
      { name: 'Charlottetown' },
      { name: 'Summerside' }
    ],
  },
  {
    name: 'Northwest Territories',
    code: 'NT',
    cities: [
        { name: 'Yellowknife' }
    ],
  },
  {
    name: 'Yukon',
    code: 'YT',
    cities: [
        { name: 'Whitehorse' }
    ],
  },
  {
    name: 'Nunavut',
    code: 'NU',
    cities: [
        { name: 'Iqaluit' }
    ],
  },
];


export async function GET() {
  try {
    const caDocRef = doc(db, 'countries', 'ca');
    
    await updateDoc(caDocRef, {
      states: canadianProvinces,
    });

    return NextResponse.json({ message: 'Canadian city data updated successfully!' });
  } catch (error) {
    console.error('Error updating Canadian city data:', error);
    return NextResponse.json({ message: 'Error updating Canadian city data.' }, { status: 500 });
  }
}
