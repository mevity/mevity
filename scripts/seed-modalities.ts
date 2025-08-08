
// To run this script, use: npm run db:seed

import { collection, doc, setDoc } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import { allModalities } from '../src/lib/mock-data';

async function seedModalities() {
  console.log('Starting to seed modalities...');
  const modalitiesCollection = collection(db, 'modalities');
  let count = 0;

  try {
    for (const modality of allModalities) {
      // Use the modality's 'id' (slug) as the document ID
      const modalityRef = doc(modalitiesCollection, modality.id);
      await setDoc(modalityRef, modality);
      count++;
      console.log(`[${count}/${allModalities.length}] Added: ${modality.name}`);
    }
    console.log(`\nSuccessfully seeded ${count} modalities into the 'modalities' collection.`);
    console.log('Database seeding complete!');
  } catch (error) {
    console.error('Error seeding database:', error);
    console.log('\nPlease ensure your Firestore security rules allow writes to the "modalities" collection or that you are authenticated with sufficient permissions.');
  }
}

seedModalities();
