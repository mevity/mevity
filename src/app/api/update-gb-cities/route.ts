
import { NextResponse } from 'next/server';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { State } from '@/lib/mock-data';

const ukCountries: State[] = [
  {
    name: 'England',
    code: 'ENG',
    cities: [
      { name: 'London' },
      { name: 'Birmingham' },
      { name: 'Manchester' },
      { name: 'Liverpool' },
      { name: 'Leeds' },
      { name: 'Sheffield' },
      { name: 'Bristol' },
      { name: 'Newcastle upon Tyne' },
      { name: 'Nottingham' },
      { name: 'Southampton' },
      { name: 'Leicester' },
      { name: 'Coventry' },
      { name: 'Bradford' },
      { name: 'Stoke-on-Trent' },
      { name: 'Wolverhampton' },
      { name: 'Plymouth' },
      { name: 'Derby' },
      { name: 'Reading' },
      { name: 'York' },
      { name: 'Oxford' },
      { name: 'Cambridge' },
      { name: 'Brighton and Hove' },
    ],
  },
  {
    name: 'Scotland',
    code: 'SCT',
    cities: [
      { name: 'Glasgow' },
      { name: 'Edinburgh' },
      { name: 'Aberdeen' },
      { name: 'Dundee' },
      { name: 'Inverness' },
      { name: 'Stirling' },
      { name: 'Perth' },
    ],
  },
  {
    name: 'Wales',
    code: 'WLS',
    cities: [
      { name: 'Cardiff' },
      { name: 'Swansea' },
      { name: 'Newport' },
      { name: 'Wrexham' },
      { name: 'Bangor' },
    ],
  },
  {
    name: 'Northern Ireland',
    code: 'NIR',
    cities: [
      { name: 'Belfast' },
      { name: 'Derry' },
      { name: 'Lisburn' },
      { name: 'Newry' },
      { name: 'Armagh' },
    ],
  },
];


export async function GET() {
  try {
    const gbDocRef = doc(db, 'countries', 'gb');
    
    await updateDoc(gbDocRef, {
      states: ukCountries,
    });

    return NextResponse.json({ message: 'UK city data updated successfully!' });
  } catch (error) {
    console.error('Error updating UK city data:', error);
    return NextResponse.json({ message: 'Error updating UK city data.' }, { status: 500 });
  }
}
