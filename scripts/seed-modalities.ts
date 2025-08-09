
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
      { name: 'Alabama', code: 'AL', cities: [{ name: 'Birmingham' }, { name: 'Montgomery' }, { name: 'Huntsville' }] },
      { name: 'Alaska', code: 'AK', cities: [{ name: 'Anchorage' }, { name: 'Fairbanks' }, { name: 'Juneau' }] },
      { name: 'Arizona', code: 'AZ', cities: [{ name: 'Phoenix' }, { name: 'Tucson' }, { name: 'Scottsdale' }] },
      { name: 'Arkansas', code: 'AR', cities: [{ name: 'Little Rock' }, { name: 'Fayetteville' }, { name: 'Fort Smith' }] },
      { name: 'California', code: 'CA', cities: [{ name: 'Los Angeles' }, { name: 'San Francisco' }, { name: 'San Diego' }, { name: 'Sacramento' }, { name: 'San Jose' }] },
      { name: 'Colorado', code: 'CO', cities: [{ name: 'Denver' }, { name: 'Boulder' }, { name: 'Colorado Springs' }] },
      { name: 'Connecticut', code: 'CT', cities: [{ name: 'Hartford' }, { name: 'New Haven' }, { name: 'Stamford' }] },
      { name: 'Delaware', code: 'DE', cities: [{ name: 'Wilmington' }, { name: 'Dover' }] },
      { name: 'Florida', code: 'FL', cities: [{ name: 'Miami' }, { name: 'Orlando' }, { name: 'Tampa' }, { name: 'Jacksonville' }] },
      { name: 'Georgia', code: 'GA', cities: [{ name: 'Atlanta' }, { name: 'Savannah' }, { name: 'Augusta' }] },
      { name: 'Hawaii', code: 'HI', cities: [{ name: 'Honolulu' }, { name: 'Maui' }, { name: 'Kailua-Kona' }] },
      { name: 'Idaho', code: 'ID', cities: [{ name: 'Boise' }, { name: 'Idaho Falls' }, { name: 'Coeur d\'Alene' }] },
      { name: 'Illinois', code: 'IL', cities: [{ name: 'Chicago' }, { name: 'Springfield' }, { name: 'Naperville' }] },
      { name: 'Indiana', code: 'IN', cities: [{ name: 'Indianapolis' }, { name: 'Fort Wayne' }, { name: 'South Bend' }] },
      { name: 'Iowa', code: 'IA', cities: [{ name: 'Des Moines' }, { name: 'Cedar Rapids' }, { name: 'Davenport' }] },
      { name: 'Kansas', code: 'KS', cities: [{ name: 'Wichita' }, { name: 'Kansas City' }, { name: 'Topeka' }] },
      { name: 'Kentucky', code: 'KY', cities: [{ name: 'Louisville' }, { name: 'Lexington' }, { name: 'Bowling Green' }] },
      { name: 'Louisiana', code: 'LA', cities: [{ name: 'New Orleans' }, { name: 'Baton Rouge' }, { name: 'Shreveport' }] },
      { name: 'Maine', code: 'ME', cities: [{ name: 'Portland' }, { name: 'Augusta' }, { name: 'Bangor' }] },
      { name: 'Maryland', code: 'MD', cities: [{ name: 'Baltimore' }, { name: 'Annapolis' }, { name: 'Ocean City' }] },
      { name: 'Massachusetts', code: 'MA', cities: [{ name: 'Boston' }, { name: 'Cambridge' }, { name: 'Salem' }] },
      { name: 'Michigan', code: 'MI', cities: [{ name: 'Detroit' }, { name: 'Grand Rapids' }, { name: 'Ann Arbor' }] },
      { name: 'Minnesota', code: 'MN', cities: [{ name: 'Minneapolis' }, { name: 'Saint Paul' }, { name: 'Duluth' }] },
      { name: 'Mississippi', code: 'MS', cities: [{ name: 'Jackson' }, { name: 'Gulfport' }, { name: 'Hattiesburg' }] },
      { name: 'Missouri', code: 'MO', cities: [{ name: 'Kansas City' }, { name: 'Saint Louis' }, { name: 'Springfield' }] },
      { name: 'Montana', code: 'MT', cities: [{ name: 'Bozeman' }, { name: 'Missoula' }, { name: 'Billings' }] },
      { name: 'Nebraska', code: 'NE', cities: [{ name: 'Omaha' }, { name: 'Lincoln' }] },
      { name: 'Nevada', code: 'NV', cities: [{ name: 'Las Vegas' }, { name: 'Reno' }, { name: 'Lake Tahoe' }] },
      { name: 'New Hampshire', code: 'NH', cities: [{ name: 'Manchester' }, { name: 'Concord' }, { name: 'Portsmouth' }] },
      { name: 'New Jersey', code: 'NJ', cities: [{ name: 'Newark' }, { name: 'Jersey City' }, { name: 'Atlantic City' }] },
      { name: 'New Mexico', code: 'NM', cities: [{ name: 'Albuquerque' }, { name: 'Santa Fe' }, { name: 'Taos' }] },
      { name: 'New York', code: 'NY', cities: [{ name: 'New York City' }, { name: 'Buffalo' }, { name: 'Albany' }, { name: 'Syracuse' }] },
      { name: 'North Carolina', code: 'NC', cities: [{ name: 'Charlotte' }, { name: 'Raleigh' }, { name: 'Asheville' }] },
      { name: 'North Dakota', code: 'ND', cities: [{ name: 'Fargo' }, { name: 'Bismarck' }] },
      { name: 'Ohio', code: 'OH', cities: [{ name: 'Columbus' }, { name: 'Cleveland' }, { name: 'Cincinnati' }] },
      { name: 'Oklahoma', code: 'OK', cities: [{ name: 'Oklahoma City' }, { name: 'Tulsa' }, { name: 'Norman' }] },
      { name: 'Oregon', code: 'OR', cities: [{ name: 'Portland' }, { name: 'Eugene' }, { name: 'Bend' }] },
      { name: 'Pennsylvania', code: 'PA', cities: [{ name: 'Philadelphia' }, { name: 'Pittsburgh' }, { name: 'Harrisburg' }] },
      { name: 'Rhode Island', code: 'RI', cities: [{ name: 'Providence' }, { name: 'Newport' }] },
      { name: 'South Carolina', code: 'SC', cities: [{ name: 'Charleston' }, { name: 'Columbia' }, { name: 'Myrtle Beach' }] },
      { name: 'South Dakota', code: 'SD', cities: [{ name: 'Sioux Falls' }, { name: 'Rapid City' }] },
      { name: 'Tennessee', code: 'TN', cities: [{ name: 'Nashville' }, { name: 'Memphis' }, { name: 'Knoxville' }] },
      { name: 'Texas', code: 'TX', cities: [{ name: 'Houston' }, { name: 'Austin' }, { name: 'Dallas' }, { name: 'San Antonio' }] },
      { name: 'Utah', code: 'UT', cities: [{ name: 'Salt Lake City' }, { name: 'Park City' }, { name: 'Moab' }] },
      { name: 'Vermont', code: 'VT', cities: [{ name: 'Burlington' }, { name: 'Montpelier' }] },
      { name: 'Virginia', code: 'VA', cities: [{ name: 'Virginia Beach' }, { name: 'Richmond' }, { name: 'Arlington' }] },
      { name: 'Washington', code: 'WA', cities: [{ name: 'Seattle' }, { name: 'Tacoma' }, { name: 'Spokane' }] },
      { name: 'West Virginia', code: 'WV', cities: [{ name: 'Charleston' }, { name: 'Morgantown' }] },
      { name: 'Wisconsin', code: 'WI', cities: [{ name: 'Milwaukee' }, { name: 'Madison' }, { name: 'Green Bay' }] },
      { name: 'Wyoming', code: 'WY', cities: [{ name: 'Jackson' }, { name: 'Cheyenne' }] },
    ],
  },
  {
    name: 'Canada',
    code: 'ca',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Fcanada-flag-icon.svg?alt=media&token=b09b3898-5110-4907-9964-8640c2bb4902',
    states: [
        { name: 'Alberta', code: 'AB', cities: [{ name: 'Calgary' }, { name: 'Edmonton' }, { name: 'Banff' }] },
        { name: 'British Columbia', code: 'BC', cities: [{ name: 'Vancouver' }, { name: 'Victoria' }, { name: 'Whistler' }] },
        { name: 'Manitoba', code: 'MB', cities: [{ name: 'Winnipeg' }, { name: 'Brandon' }] },
        { name: 'New Brunswick', code: 'NB', cities: [{ name: 'Fredericton' }, { name: 'Moncton' }, { name: 'Saint John' }] },
        { name: 'Newfoundland and Labrador', code: 'NL', cities: [{ name: 'St. John\'s' }, { name: 'Corner Brook' }] },
        { name: 'Nova Scotia', code: 'NS', cities: [{ name: 'Halifax' }, { name: 'Sydney' }] },
        { name: 'Ontario', code: 'ON', cities: [{ name: 'Toronto' }, { name: 'Ottawa' }, { name: 'Niagara Falls' }, { name: 'Hamilton' }] },
        { name: 'Prince Edward Island', code: 'PE', cities: [{ name: 'Charlottetown' }, { name: 'Summerside' }] },
        { name: 'Quebec', code: 'QC', cities: [{ name: 'Montreal' }, { name: 'Quebec City' }, { name: 'Gatineau' }] },
        { name: 'Saskatchewan', code: 'SK', cities: [{ name: 'Saskatoon' }, { name: 'Regina' }] },
    ],
  },
  {
    name: 'United Kingdom',
    code: 'gb',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Funited-kingdom-flag-icon.svg?alt=media&token=d478f3fc-f563-4f22-bd02-d5476bc32606',
    states: [
        { name: 'England', code: 'ENG', cities: [{ name: 'London' }, { name: 'Manchester' }, { name: 'Birmingham' }, { name: 'Liverpool' }, { name: 'Bristol' }] },
        { name: 'Scotland', code: 'SCT', cities: [{ name: 'Edinburgh' }, { name: 'Glasgow' }, { name: 'Aberdeen' }] },
        { name: 'Wales', code: 'WLS', cities: [{ name: 'Cardiff' }, { name: 'Swansea' }, { name: 'Newport' }] },
        { name: 'Northern Ireland', code: 'NIR', cities: [{ name: 'Belfast' }, { name: 'Derry' }] },
    ],
  },
  {
    name: 'Australia',
    code: 'au',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Faustralia-flag-icon.svg?alt=media&token=be5244c2-f2c1-4b55-ae90-35238e640b64',
    states: [
      { name: 'Australian Capital Territory', code: 'ACT', cities: [{ name: 'Canberra' }] },
      { name: 'New South Wales', code: 'NSW', cities: [{ name: 'Sydney' }, { name: 'Newcastle' }, { name: 'Wollongong' }, { name: 'Byron Bay' }] },
      { name: 'Northern Territory', code: 'NT', cities: [{ name: 'Darwin' }, { name: 'Alice Springs' }] },
      { name: 'Queensland', code: 'QLD', cities: [{ name: 'Brisbane' }, { name: 'Gold Coast' }, { name: 'Cairns' }, { name: 'Sunshine Coast' }] },
      { name: 'South Australia', code: 'SA', cities: [{ name: 'Adelaide' }, { name: 'Mount Gambier' }, { name: 'Barossa Valley' }] },
      { name: 'Tasmania', code: 'TAS', cities: [{ name: 'Hobart' }, { name: 'Launceston' }] },
      { name: 'Victoria', code: 'VIC', cities: [{ name: 'Melbourne' }, { name: 'Geelong' }, { name: 'Ballarat' }, { name: 'Bendigo' }] },
      { name: 'Western Australia', code: 'WA', cities: [{ name: 'Perth' }, { name: 'Fremantle' }, { name: 'Broome' }, { name: 'Margaret River' }] },
    ],
  },
  {
    name: 'New Zealand',
    code: 'nz',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Fnew-zealand-flag-icon.svg?alt=media&token=5ba9e283-9fe3-4142-814d-854d88718bbd',
    states: [
        { name: 'Auckland', code: 'AUK', cities: [{ name: 'Auckland' }] },
        { name: 'Bay of Plenty', code: 'BOP', cities: [{ name: 'Tauranga' }, { name: 'Rotorua' }] },
        { name: 'Canterbury', code: 'CAN', cities: [{ name: 'Christchurch' }, { name: 'Timaru' }] },
        { name: 'Gisborne', code: 'GIS', cities: [{ name: 'Gisborne' }] },
        { name: 'Hawke\'s Bay', code: 'HKB', cities: [{ name: 'Napier' }, { name: 'Hastings' }] },
        { name: 'Manawatū-Whanganui', code: 'MWT', cities: [{ name: 'Palmerston North' }, { name: 'Whanganui' }] },
        { name: 'Marlborough', code: 'MBH', cities: [{ name: 'Blenheim' }] },
        { name: 'Nelson', code: 'NSN', cities: [{ name: 'Nelson' }] },
        { name: 'Northland', code: 'NTL', cities: [{ name: 'Whangārei' }, { name: 'Paihia' }] },
        { name: 'Otago', code: 'OTA', cities: [{ name: 'Dunedin' }, { name: 'Queenstown' }] },
        { name: 'Southland', code: 'STL', cities: [{ name: 'Invercargill' }] },
        { name: 'Taranaki', code: 'TKI', cities: [{ name: 'New Plymouth' }] },
        { name: 'Tasman', code: 'TAS', cities: [{ name: 'Richmond' }] },
        { name: 'Waikato', code: 'WKO', cities: [{ name: 'Hamilton' }, { name: 'Taupō' }] },
        { name: 'Wellington', code: 'WGN', cities: [{ name: 'Wellington' }, { name: 'Lower Hutt' }] },
        { name: 'West Coast', code: 'WTC', cities: [{ name: 'Greymouth' }, { name: 'Hokitika' }] },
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
