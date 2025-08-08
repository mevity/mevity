import { NextResponse } from 'next/server';
import { doc, setDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { country } from '@/lib/seed-data-gb';

export async function GET() {
  try {
    const countryRef = doc(db, 'countries', country.code);
    await setDoc(countryRef, country);
    return NextResponse.json({ message: 'United Kingdom data seeded successfully!' });
  } catch (error: any) {
    return NextResponse.json({ message: 'Error seeding database', error: error.message }, { status: 500 });
  }
}
