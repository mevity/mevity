
import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { countryDataNZ } from '@/lib/seed-data-nz';

export async function GET() {
  try {
    const countryRef = doc(db, 'countries', 'nz');
    
    // Create a plain object to ensure it's serializable for Firestore
    const dataToSet = {
        name: countryDataNZ.name,
        code: countryDataNZ.code,
        flagUrl: countryDataNZ.flagUrl,
        states: countryDataNZ.states.map(state => ({
            name: state.name,
            code: state.code,
            cities: state.cities.map(city => ({ name: city.name }))
        }))
    };

    await setDoc(countryRef, dataToSet);

    return NextResponse.json({ message: 'New Zealand data seeded successfully!' });
  } catch (error) {
    console.error('Error seeding New Zealand data:', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return new NextResponse(JSON.stringify({ message: "Error seeding database", error: errorMessage }), { status: 500 });
  }
}
