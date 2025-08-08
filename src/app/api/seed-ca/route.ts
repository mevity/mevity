
import { NextResponse } from 'next/server';
import { collection, doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { countryDataCA } from '@/lib/seed-data-ca';

export async function GET() {
  try {
    const countryRef = doc(db, 'countries', 'ca');
    await setDoc(countryRef, countryDataCA);
    
    return NextResponse.json({ message: 'Canada data seeded successfully!' });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json({ message: 'Error seeding database', error: (error as Error).message }, { status: 500 });
  }
}
