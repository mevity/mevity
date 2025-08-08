
import { NextResponse } from 'next/server';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { State } from '@/lib/mock-data';

const australianStates: State[] = [
    {
    name: 'New South Wales',
    code: 'NSW',
    cities: [
      { name: 'Sydney' },
      { name: 'Newcastle' },
      { name: 'Wollongong' },
      { name: 'Central Coast' },
      { name: 'Maitland' },
      { name: 'Tweed Heads' },
      { name: 'Coffs Harbour' },
      { name: 'Albury' },
      { name: 'Port Macquarie' },
      { name: 'Wagga Wagga' },
      { name: 'Tamworth' },
      { name: 'Orange' },
      { name: 'Dubbo' },
      { name: 'Bathurst' },
      { name: 'Blue Mountains' },
    ],
  },
  {
    name: 'Victoria',
    code: 'VIC',
    cities: [
      { name: 'Melbourne' },
      { name: 'Geelong' },
      { name: 'Ballarat' },
      { name: 'Bendigo' },
      { name: 'Shepparton' },
      { name: 'Melton' },
      { name: 'Mildura' },
      { name: 'Warrnambool' },
      { name: 'Sunbury' },
      { name: 'Wodonga' },
    ],
  },
  {
    name: 'Queensland',
    code: 'QLD',
    cities: [
      { name: 'Brisbane' },
      { name: 'Gold Coast' },
      { name: 'Sunshine Coast' },
      { name: 'Townsville' },
      { name: 'Cairns' },
      { name: 'Toowoomba' },
      { name: 'Mackay' },
      { name: 'Rockhampton' },
      { name: 'Bundaberg' },
      { name: 'Hervey Bay' },
    ],
  },
  {
    name: 'Western Australia',
    code: 'WA',
    cities: [
      { name: 'Perth' },
      { name: 'Mandurah' },
      { name: 'Bunbury' },
      { name: 'Geraldton' },
      { name: 'Albany' },
      { name: 'Kalgoorlie-Boulder' },
      { name: 'Busselton' },
    ],
  },
  {
    name: 'South Australia',
    code: 'SA',
    cities: [
      { name: 'Adelaide' },
      { name: 'Mount Gambier' },
      { name: 'Whyalla' },
      { name: 'Gawler' },
      { name: 'Port Pirie' },
      { name: 'Bridgewater' },
      { name: 'Port Augusta' },
      { name: 'Murray Bridge' },
      { name: 'Port Lincoln' },
      { name: 'Victor Harbor' },
    ],
  },
  {
    name: 'Tasmania',
    code: 'TAS',
    cities: [
      { name: 'Hobart' },
      { name: 'Launceston' },
      { name: 'Devonport' },
      { name: 'Burnie' },
      { name: 'Kingston' },
    ],
  },
  {
    name: 'Australian Capital Territory',
    code: 'ACT',
    cities: [{ name: 'Canberra' }],
  },
  {
    name: 'Northern Territory',
    code: 'NT',
    cities: [
      { name: 'Darwin' },
      { name: 'Alice Springs' },
      { name: 'Palmerston' },
    ],
  },
];


export async function GET() {
  try {
    const auDocRef = doc(db, 'countries', 'au');
    
    await updateDoc(auDocRef, {
      states: australianStates,
    });

    return NextResponse.json({ message: 'Australian city data updated successfully!' });
  } catch (error) {
    console.error('Error updating Australian city data:', error);
    return NextResponse.json({ message: 'Error updating Australian city data.' }, { status: 500 });
  }
}
