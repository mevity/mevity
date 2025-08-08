
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const usDocRef = doc(db, 'countries', 'us');
    const usDoc = await getDoc(usDocRef);

    if (usDoc.exists()) {
        await updateDoc(usDocRef, {
            code: 'us'
        });
        return NextResponse.json({ message: 'US data updated successfully!' });
    } else {
        return NextResponse.json({ message: 'US document not found.' }, { status: 404 });
    }
  } catch (error) {
    console.error('Error updating US data:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ message: 'Error updating US data', error: errorMessage }, { status: 500 });
  }
}
