
import { NextResponse } from 'next/server';
import { db } from '@/lib/firebase';
import { collection, writeBatch, doc } from 'firebase/firestore/lite';
import { countriesData } from '@/lib/seed-data';

export async function GET() {
  try {
    const batch = writeBatch(db);
    const countriesCollection = collection(db, 'countries');

    countriesData.forEach(country => {
      const { code, ...data } = country;
      const countryDocRef = doc(countriesCollection, code);
      // Convert nested objects to be Firestore compatible
      const firestoreData = {
        ...data,
        states: data.states.map(state => ({
            ...state,
            cities: state.cities.map(city => ({...city}))
        }))
      };
      batch.set(countryDocRef, firestoreData);
    });

    await batch.commit();
    return NextResponse.json({ message: 'Database seeded successfully!' }, { status: 200 });

  } catch (error) {
    console.error("Error seeding database:", error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Error seeding database', error: errorMessage }, { status: 500 });
  }
}
