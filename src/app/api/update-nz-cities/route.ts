
import { NextResponse } from 'next/server';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { State } from '@/lib/mock-data';

const newZealandRegions: State[] = [
    {
    name: 'Auckland',
    code: 'AUK',
    cities: [
      { name: 'Auckland' },
      { name: 'Manukau' },
      { name: 'Waitākere' },
      { name: 'North Shore' },
      { name: 'Pukekohe' },
    ],
  },
  {
    name: 'Wellington',
    code: 'WGN',
    cities: [
      { name: 'Wellington' },
      { name: 'Lower Hutt' },
      { name: 'Upper Hutt' },
      { name: 'Porirua' },
      { name: 'Kāpiti' },
    ],
  },
  {
    name: 'Canterbury',
    code: 'CAN',
    cities: [
      { name: 'Christchurch' },
      { name: 'Timaru' },
      { name: 'Ashburton' },
      { name: 'Rangiora' },
    ],
  },
  {
    name: 'Waikato',
    code: 'WKO',
    cities: [
      { name: 'Hamilton' },
      { name: 'Taupō' },
      { name: 'Cambridge' },
      { name: 'Tokoroa' },
    ],
  },
  {
    name: 'Bay of Plenty',
    code: 'BOP',
    cities: [
        { name: 'Tauranga' }, 
        { name: 'Rotorua' }, 
        { name: 'Whakatāne' }
    ],
  },
  {
    name: 'Otago',
    code: 'OTA',
    cities: [
        { name: 'Dunedin' }, 
        { name: 'Queenstown' }, 
        { name: 'Wānaka' }, 
        { name: 'Oamaru' }
    ],
  },
  {
    name: 'Northland',
    code: 'NTL',
    cities: [
        { name: 'Whangārei' }, 
        { name: 'Kerikeri' }, 
        { name: 'Kaitaia' }
    ],
  },
  {
    name: 'Manawatū-Whanganui',
    code: 'MWT',
    cities: [
      { name: 'Palmerston North' },
      { name: 'Whanganui' },
      { name: 'Levin' },
    ],
  },
  {
    name: "Hawke's Bay",
    code: 'HKB',
    cities: [
        { name: 'Napier' }, 
        { name: 'Hastings' }
    ],
  },
  {
    name: 'Taranaki',
    code: 'TKI',
    cities: [
        { name: 'New Plymouth' }
    ],
  },
  {
    name: 'Southland',
    code: 'STL',
    cities: [
        { name: 'Invercargill' }, 
        { name: 'Gore' }
    ],
  },
  {
    name: 'Nelson',
    code: 'NSN',
    cities: [
        { name: 'Nelson' }
    ],
  },
  {
    name: 'Gisborne',
    code: 'GIS',
    cities: [
        { name: 'Gisborne' }
    ],
  },
  {
    name: 'Marlborough',
    code: 'MBH',
    cities: [
        { name: 'Blenheim' }
    ],
  },
  {
    name: 'Tasman',
    code: 'TAS',
    cities: [
        { name: 'Richmond' }
    ],
  },
  {
    name: 'West Coast',
    code: 'WTC',
    cities: [
        { name: 'Greymouth' }
    ],
  },
];


export async function GET() {
  try {
    const nzDocRef = doc(db, 'countries', 'nz');
    
    await updateDoc(nzDocRef, {
      states: newZealandRegions,
    });

    return NextResponse.json({ message: 'New Zealand city data updated successfully!' });
  } catch (error) {
    console.error('Error updating New Zealand city data:', error);
    return NextResponse.json({ message: 'Error updating New Zealand city data.' }, { status: 500 });
  }
}
