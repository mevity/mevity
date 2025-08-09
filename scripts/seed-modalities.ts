
// To run this script, use: npm run db:seed

import { collection, doc, setDoc } from 'firebase/firestore';
import { db } from '../src/lib/firebase';
import { allModalities, type Country } from '../src/lib/mock-data';

const countries: Omit<Country, 'id'>[] = [
  {
    name: 'United States',
    code: 'us',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Funited-states-flag-icon.svg?alt=media&token=26f2f2fd-2245-4e33-bc1b-1a874c54013b',
    states: [
      { name: 'California', code: 'CA', cities: [{ name: 'Los Angeles' }, { name: 'San Francisco' }] },
      { name: 'New York', code: 'NY', cities: [{ name: 'New York City' }, { name: 'Buffalo' }] },
      { name: 'Texas', code: 'TX', cities: [{ name: 'Houston' }, { name: 'Austin' }] },
      { name: 'Florida', code: 'FL', cities: [{ name: 'Miami' }, { name: 'Orlando' }] },
    ],
  },
  {
    name: 'Canada',
    code: 'ca',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Fcanada-flag-icon.svg?alt=media&token=b09b3898-5110-4907-9964-8640c2bb4902',
    states: [
        { name: 'Ontario', code: 'ON', cities: [{ name: 'Toronto' }, { name: 'Ottawa' }] },
        { name: 'Quebec', code: 'QC', cities: [{ name: 'Montreal' }, { name: 'Quebec City' }] },
    ],
  },
  {
    name: 'United Kingdom',
    code: 'gb',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Funited-kingdom-flag-icon.svg?alt=media&token=d478f3fc-f563-4f22-bd02-d5476bc32606',
    states: [
        { name: 'England', code: 'ENG', cities: [{ name: 'London' }, { name: 'Manchester' }] },
        { name: 'Scotland', code: 'SCT', cities: [{ name: 'Edinburgh' }, { name: 'Glasgow' }] },
    ],
  },
  {
    name: 'Australia',
    code: 'au',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Faustralia-flag-icon.svg?alt=media&token=be5244c2-f2c1-4b55-ae90-35238e640b64',
    states: [
      { name: 'New South Wales', code: 'NSW', cities: [{ name: 'Sydney' }, { name: 'Newcastle' }] },
      { name: 'Victoria', code: 'VIC', cities: [{ name: 'Melbourne' }, { name: 'Geelong' }] },
      { name: 'Queensland', code: 'QLD', cities: [{ name: 'Brisbane' }, { name: 'Gold Coast' }] },
      { name: 'Western Australia', code: 'WA', cities: [{ name: 'Perth' }, { name: 'Fremantle' }] },
      { name: 'South Australia', code: 'SA', cities: [{ name: 'Adelaide' }, { name: 'Mount Gambier' }] },
      { name: 'Tasmania', code: 'TAS', cities: [{ name: 'Hobart' }, { name: 'Launceston' }] },
      { name: 'Australian Capital Territory', code: 'ACT', cities: [{ name: 'Canberra' }] },
      { name: 'Northern Territory', code: 'NT', cities: [{ name: 'Darwin' }, { name: 'Alice Springs' }] },
    ],
  },
  {
    name: 'New Zealand',
    code: 'nz',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Fnew-zealand-flag-icon.svg?alt=media&token=5ba9e283-9fe3-4142-814d-854d88718bbd',
    states: [
        { name: 'Auckland', code: 'AUK', cities: [{ name: 'Auckland' }] },
        { name: 'Wellington', code: 'WGN', cities: [{ name: 'Wellington' }] },
    ],
  }
];

async function seedDatabase() {
  console.log('Starting to seed database...');
  
  // Seed Modalities
  const modalitiesCollection = collection(db, 'modalities');
  let modalityCount = 0;
  try {
    for (const modality of allModalities) {
      const modalityRef = doc(modalitiesCollection, modality.id);
      await setDoc(modalityRef, modality);
      modalityCount++;
    }
    console.log(`[${modalityCount}/${allModalities.length}] Successfully seeded ${modalityCount} modalities.`);
  } catch (error) {
    console.error('Error seeding modalities:', error);
  }

  // Seed Countries
  const countriesCollection = collection(db, 'countries');
  let countryCount = 0;
  try {
    for (const country of countries) {
      const countryRef = doc(countriesCollection, country.code);
      await setDoc(countryRef, country);
      countryCount++;
    }
    console.log(`[${countryCount}/${countries.length}] Successfully seeded ${countryCount} countries.`);
  } catch (error) {
    console.error('Error seeding countries:', error);
  }
  
  console.log('\nDatabase seeding complete!');
  if (modalityCount === 0 || countryCount === 0) {
      console.log('Please ensure your Firestore security rules allow writes or that you are authenticated with sufficient permissions.');
  }
}

seedDatabase();
