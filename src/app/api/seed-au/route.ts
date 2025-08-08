
import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { doc, setDoc } from 'firebase/firestore';
import { countryDataAU } from '@/lib/seed-data-au';

export async function GET() {
  try {
    const countryRef = doc(db, 'countries', 'au');
    
    // Create a plain object to ensure it's serializable for Firestore
    const dataToSet = {
        name: countryDataAU.name,
        code: countryDataAU.code,
        flagUrl: countryDataAU.flagUrl,
        states: countryDataAU.states.map(state => ({
            name: state.name,
            code: state.code,
            cities: state.cities.map(city => ({ name: city.name }))
        }))
    };

    await setDoc(countryRef, dataToSet);

    return NextResponse.json({ message: 'Australia data seeded successfully!' });
  } catch (error) {
    console.error('Error seeding Australia data:', error);
    const errorMessage = error instanceof Error ? error.message : String(error);
    return new NextResponse(JSON.stringify({ message: "Error seeding database", error: errorMessage }), { status: 500 });
  }
}
