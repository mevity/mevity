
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
      { name: 'Alabama', code: 'AL', cities: [{ name: 'Birmingham' }, { name: 'Montgomery' }, { name: 'Huntsville' }, { name: 'Mobile' }, { name: 'Tuscaloosa' }] },
      { name: 'Alaska', code: 'AK', cities: [{ name: 'Anchorage' }, { name: 'Fairbanks' }, { name: 'Juneau' }, { name: 'Wasilla' }, { name: 'Sitka' }] },
      { name: 'Arizona', code: 'AZ', cities: [{ name: 'Phoenix' }, { name: 'Tucson' }, { name: 'Mesa' }, { name: 'Chandler' }, { name: 'Scottsdale' }, { name: 'Glendale' }, { name: 'Gilbert' }, { name: 'Tempe' }, { name: 'Peoria' }, { name: 'Surprise' }] },
      { name: 'Arkansas', code: 'AR', cities: [{ name: 'Little Rock' }, { name: 'Fayetteville' }, { name: 'Fort Smith' }, { name: 'Springdale' }, { name: 'Jonesboro' }] },
      { name: 'California', code: 'CA', cities: [{ name: 'Los Angeles' }, { name: 'San Diego' }, { name: 'San Jose' }, { name: 'San Francisco' }, { name: 'Fresno' }, { name: 'Sacramento' }, { name: 'Long Beach' }, { name: 'Oakland' }, { name: 'Bakersfield' }, { name: 'Anaheim' }, { name: 'Santa Ana' }, { name: 'Riverside' }, { name: 'Stockton' }, { name: 'Irvine' }, { name: 'Pasadena' }] },
      { name: 'Colorado', code: 'CO', cities: [{ name: 'Denver' }, { name: 'Colorado Springs' }, { name: 'Aurora' }, { name: 'Fort Collins' }, { name: 'Lakewood' }, { name: 'Thornton' }, { name: 'Arvada' }, { name: 'Westminster' }, { name: 'Pueblo' }, { name: 'Boulder' }] },
      { name: 'Connecticut', code: 'CT', cities: [{ name: 'Bridgeport' }, { name: 'New Haven' }, { name: 'Stamford' }, { name: 'Hartford' }, { name: 'Waterbury' }, { name: 'Norwalk' }] },
      { name: 'Delaware', code: 'DE', cities: [{ name: 'Wilmington' }, { name: 'Dover' }, { name: 'Newark' }, { name: 'Middletown' }] },
      { name: 'Florida', code: 'FL', cities: [{ name: 'Jacksonville' }, { name: 'Miami' }, { name: 'Tampa' }, { name: 'Orlando' }, { name: 'St. Petersburg' }, { name: 'Hialeah' }, { name: 'Tallahassee' }, { name: 'Fort Lauderdale' }, { name: 'Port St. Lucie' }, { name: 'Cape Coral' }, { name: 'Pembroke Pines' }, { name: 'Hollywood' }] },
      { name: 'Georgia', code: 'GA', cities: [{ name: 'Atlanta' }, { name: 'Augusta' }, { name: 'Columbus' }, { name: 'Macon' }, { name: 'Savannah' }, { name: 'Athens' }, { name: 'Sandy Springs' }, { name: 'Roswell' }, { name: 'Johns Creek' }] },
      { name: 'Hawaii', code: 'HI', cities: [{ name: 'Honolulu' }, { name: 'East Honolulu' }, { name: 'Pearl City' }, { name: 'Hilo' }, { name: 'Kailua' }, { name: 'Waipahu' }] },
      { name: 'Idaho', code: 'ID', cities: [{ name: 'Boise' }, { name: 'Meridian' }, { name: 'Nampa' }, { name: 'Idaho Falls' }, { name: 'Caldwell' }] },
      { name: 'Illinois', code: 'IL', cities: [{ name: 'Chicago' }, { name: 'Aurora' }, { name: 'Joliet' }, { name: 'Naperville' }, { name: 'Rockford' }, { name: 'Springfield' }, { name: 'Peoria' }, { name: 'Elgin' }] },
      { name: 'Indiana', code: 'IN', cities: [{ name: 'Indianapolis' }, { name: 'Fort Wayne' }, { name: 'Evansville' }, { name: 'South Bend' }, { name: 'Carmel' }, { name: 'Fishers' }] },
      { name: 'Iowa', code: 'IA', cities: [{ name: 'Des Moines' }, { name: 'Cedar Rapids' }, { name: 'Davenport' }, { name: 'Sioux City' }, { name: 'Iowa City' }] },
      { name: 'Kansas', code: 'KS', cities: [{ name: 'Wichita' }, { name: 'Overland Park' }, { name: 'Kansas City' }, { name: 'Topeka' }, { name: 'Olathe' }] },
      { name: 'Kentucky', code: 'KY', cities: [{ name: 'Louisville' }, { name: 'Lexington' }, { name: 'Bowling Green' }, { name: 'Owensboro' }, { name: 'Covington' }] },
      { name: 'Louisiana', code: 'LA', cities: [{ name: 'New Orleans' }, { name: 'Baton Rouge' }, { name: 'Shreveport' }, { name: 'Lafayette' }, { name: 'Lake Charles' }] },
      { name: 'Maine', code: 'ME', cities: [{ name: 'Portland' }, { name: 'Lewiston' }, { name: 'Bangor' }, { name: 'South Portland' }] },
      { name: 'Maryland', code: 'MD', cities: [{ name: 'Baltimore' }, { name: 'Columbia' }, { name: 'Germantown' }, { name: 'Silver Spring' }, { name: 'Frederick' }, { name: 'Annapolis' }] },
      { name: 'Massachusetts', code: 'MA', cities: [{ name: 'Boston' }, { name: 'Worcester' }, { name: 'Springfield' }, { name: 'Cambridge' }, { name: 'Lowell' }, { name: 'Brockton' }, { name: 'Quincy' }, { name: 'Lynn' }, { name: 'Fall River' }, { name: 'Newton' }] },
      { name: 'Michigan', code: 'MI', cities: [{ name: 'Detroit' }, { name: 'Grand Rapids' }, { name: 'Warren' }, { name: 'Sterling Heights' }, { name: 'Ann Arbor' }, { name: 'Lansing' }, { name: 'Flint' }] },
      { name: 'Minnesota', code: 'MN', cities: [{ name: 'Minneapolis' }, { name: 'Saint Paul' }, { name: 'Rochester' }, { name: 'Duluth' }, { name: 'Bloomington' }] },
      { name: 'Mississippi', code: 'MS', cities: [{ name: 'Jackson' }, { name: 'Gulfport' }, { name: 'Southaven' }, { name: 'Biloxi' }, { name: 'Hattiesburg' }] },
      { name: 'Missouri', code: 'MO', cities: [{ name: 'Kansas City' }, { name: 'Saint Louis' }, { name: 'Springfield' }, { name: 'Columbia' }, { name: 'Independence' }] },
      { name: 'Montana', code: 'MT', cities: [{ name: 'Billings' }, { name: 'Missoula' }, { name: 'Great Falls' }, { name: 'Bozeman' }, { name: 'Butte' }] },
      { name: 'Nebraska', code: 'NE', cities: [{ name: 'Omaha' }, { name: 'Lincoln' }, { name: 'Bellevue' }, { name: 'Grand Island' }] },
      { name: 'Nevada', code: 'NV', cities: [{ name: 'Las Vegas' }, { name: 'Henderson' }, { name: 'Reno' }, { name: 'North Las Vegas' }, { name: 'Sparks' }, { name: 'Carson City' }] },
      { name: 'New Hampshire', code: 'NH', cities: [{ name: 'Manchester' }, { name: 'Nashua' }, { name: 'Concord' }, { name: 'Dover' }] },
      { name: 'New Jersey', code: 'NJ', cities: [{ name: 'Newark' }, { name: 'Jersey City' }, { name: 'Paterson' }, { name: 'Elizabeth' }, { name: 'Trenton' }, { name: 'Clifton' }, { name: 'Camden' }, { name: 'Atlantic City' }] },
      { name: 'New Mexico', code: 'NM', cities: [{ name: 'Albuquerque' }, { name: 'Las Cruces' }, { name: 'Rio Rancho' }, { name: 'Santa Fe' }, { name: 'Roswell' }] },
      { name: 'New York', code: 'NY', cities: [{ name: 'New York City' }, { name: 'Buffalo' }, { name: 'Rochester' }, { name: 'Yonkers' }, { name: 'Syracuse' }, { name: 'Albany' }, { name: 'New Rochelle' }, { name: 'Mount Vernon' }, { name: 'Schenectady' }, { name: 'Utica' }] },
      { name: 'North Carolina', code: 'NC', cities: [{ name: 'Charlotte' }, { name: 'Raleigh' }, { name: 'Greensboro' }, { name: 'Durham' }, { name: 'Winston-Salem' }, { name: 'Fayetteville' }, { name: 'Cary' }, { name: 'Wilmington' }, { name: 'Asheville' }] },
      { name: 'North Dakota', code: 'ND', cities: [{ name: 'Fargo' }, { name: 'Bismarck' }, { name: 'Grand Forks' }, { name: 'Minot' }] },
      { name: 'Ohio', code: 'OH', cities: [{ name: 'Columbus' }, { name: 'Cleveland' }, { name: 'Cincinnati' }, { name: 'Toledo' }, { name: 'Akron' }, { name: 'Dayton' }, { name: 'Parma' }, { name: 'Canton' }] },
      { name: 'Oklahoma', code: 'OK', cities: [{ name: 'Oklahoma City' }, { name: 'Tulsa' }, { name: 'Norman' }, { name: 'Broken Arrow' }, { name: 'Lawton' }] },
      { name: 'Oregon', code: 'OR', cities: [{ name: 'Portland' }, { name: 'Salem' }, { name: 'Eugene' }, { name: 'Gresham' }, { name: 'Hillsboro' }, { name: 'Beaverton' }, { name: 'Bend' }] },
      { name: 'Pennsylvania', code: 'PA', cities: [{ name: 'Philadelphia' }, { name: 'Pittsburgh' }, { name: 'Allentown' }, { name: 'Erie' }, { name: 'Reading' }, { name: 'Scranton' }, { name: 'Bethlehem' }, { name: 'Lancaster' }, { name: 'Harrisburg' }] },
      { name: 'Rhode Island', code: 'RI', cities: [{ name: 'Providence' }, { name: 'Cranston' }, { name: 'Warwick' }, { name: 'Pawtucket' }] },
      { name: 'South Carolina', code: 'SC', cities: [{ name: 'Charleston' }, { name: 'Columbia' }, { name: 'North Charleston' }, { name: 'Mount Pleasant' }, { name: 'Rock Hill' }, { name: 'Greenville' }] },
      { name: 'South Dakota', code: 'SD', cities: [{ name: 'Sioux Falls' }, { name: 'Rapid City' }, { name: 'Aberdeen' }, { name: 'Brookings' }] },
      { name: 'Tennessee', code: 'TN', cities: [{ name: 'Nashville' }, { name: 'Memphis' }, { name: 'Knoxville' }, { name: 'Chattanooga' }, { name: 'Clarksville' }, { name: 'Murfreesboro' }] },
      { name: 'Texas', code: 'TX', cities: [{ name: 'Houston' }, { name: 'San Antonio' }, { name: 'Dallas' }, { name: 'Austin' }, { name: 'Fort Worth' }, { name: 'El Paso' }, { name: 'Arlington' }, { name: 'Corpus Christi' }, { name: 'Plano' }, { name: 'Laredo' }, { name: 'Lubbock' }, { name: 'Garland' }, { name: 'Irving' }] },
      { name: 'Utah', code: 'UT', cities: [{ name: 'Salt Lake City' }, { name: 'West Valley City' }, { name: 'Provo' }, { name: 'West Jordan' }, { name: 'Orem' }, { name: 'Sandy' }, { name: 'Ogden' }] },
      { name: 'Vermont', code: 'VT', cities: [{ name: 'Burlington' }, { name: 'South Burlington' }, { name: 'Rutland' }, { name: 'Essex Junction' }] },
      { name: 'Virginia', code: 'VA', cities: [{ name: 'Virginia Beach' }, { name: 'Norfolk' }, { name: 'Chesapeake' }, { name: 'Richmond' }, { name: 'Newport News' }, { name: 'Alexandria' }, { name: 'Hampton' }] },
      { name: 'Washington', code: 'WA', cities: [{ name: 'Seattle' }, { name: 'Spokane' }, { name: 'Tacoma' }, { name: 'Vancouver' }, { name: 'Bellevue' }, { name: 'Kent' }, { name: 'Everett' }, { name: 'Renton' }] },
      { name: 'West Virginia', code: 'WV', cities: [{ name: 'Charleston' }, { name: 'Huntington' }, { name: 'Morgantown' }, { name: 'Parkersburg' }] },
      { name: 'Wisconsin', code: 'WI', cities: [{ name: 'Milwaukee' }, { name: 'Madison' }, { name: 'Green Bay' }, { name: 'Kenosha' }, { name: 'Racine' }] },
      { name: 'Wyoming', code: 'WY', cities: [{ name: 'Cheyenne' }, { name: 'Casper' }, { name: 'Laramie' }, { name: 'Gillette' }] },
    ],
  },
  {
    name: 'Canada',
    code: 'ca',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Fcanada-flag-icon.svg?alt=media&token=b09b3898-5110-4907-9964-8640c2bb4902',
    states: [
      { name: 'Alberta', code: 'AB', cities: [{ name: 'Calgary' }, { name: 'Edmonton' }, { name: 'Red Deer' }, { name: 'Lethbridge' }, { name: 'St. Albert' }, { name: 'Medicine Hat' }, { name: 'Grande Prairie' }, { name: 'Airdrie' }, { name: 'Banff' }] },
      { name: 'British Columbia', code: 'BC', cities: [{ name: 'Vancouver' }, { name: 'Surrey' }, { name: 'Burnaby' }, { name: 'Richmond' }, { name: 'Abbotsford' }, { name: 'Coquitlam' }, { name: 'Kelowna' }, { name: 'Victoria' }, { name: 'Whistler' }] },
      { name: 'Manitoba', code: 'MB', cities: [{ name: 'Winnipeg' }, { name: 'Brandon' }, { name: 'Steinbach' }, { name: 'Thompson' }] },
      { name: 'New Brunswick', code: 'NB', cities: [{ name: 'Moncton' }, { name: 'Saint John' }, { name: 'Fredericton' }, { name: 'Dieppe' }] },
      { name: 'Newfoundland and Labrador', code: 'NL', cities: [{ name: 'St. John\'s' }, { name: 'Conception Bay South' }, { name: 'Mount Pearl' }, { name: 'Corner Brook' }] },
      { name: 'Nova Scotia', code: 'NS', cities: [{ name: 'Halifax' }, { name: 'Cape Breton' }, { name: 'Truro' }, { name: 'New Glasgow' }, { name: 'Sydney' }] },
      { name: 'Ontario', code: 'ON', cities: [{ name: 'Toronto' }, { name: 'Ottawa' }, { name: 'Mississauga' }, { name: 'Brampton' }, { name: 'Hamilton' }, { name: 'London' }, { name: 'Markham' }, { name: 'Vaughan' }, { name: 'Kitchener' }, { name: 'Windsor' }, { name: 'Niagara Falls' }] },
      { name: 'Prince Edward Island', code: 'PE', cities: [{ name: 'Charlottetown' }, { name: 'Summerside' }, { name: 'Stratford' }] },
      { name: 'Quebec', code: 'QC', cities: [{ name: 'Montreal' }, { name: 'Quebec City' }, { name: 'Laval' }, { name: 'Gatineau' }, { name: 'Longueuil' }, { name: 'Sherbrooke' }, { name: 'Saguenay' }, { name: 'Lévis' }, { name: 'Trois-Rivières' }] },
      { name: 'Saskatchewan', code: 'SK', cities: [{ name: 'Saskatoon' }, { name: 'Regina' }, { name: 'Prince Albert' }, { name: 'Moose Jaw' }] },
    ],
  },
  {
    name: 'United Kingdom',
    code: 'gb',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Funited-kingdom-flag-icon.svg?alt=media&token=d478f3fc-f563-4f22-bd02-d5476bc32606',
    states: [
      { name: 'England', code: 'ENG', cities: [{ name: 'London' }, { name: 'Birmingham' }, { name: 'Manchester' }, { name: 'Liverpool' }, { name: 'Bristol' }, { name: 'Sheffield' }, { name: 'Leeds' }, { name: 'Leicester' }, { name: 'Coventry' }, { name: 'Nottingham' }, { name: 'Newcastle upon Tyne' }, { name: 'Brighton' }, { name: 'Oxford' }, { name: 'Cambridge' }] },
      { name: 'Scotland', code: 'SCT', cities: [{ name: 'Glasgow' }, { name: 'Edinburgh' }, { name: 'Aberdeen' }, { name: 'Dundee' }, { name: 'Paisley' }, { name: 'Inverness' }, { name: 'Stirling' }] },
      { name: 'Wales', code: 'WLS', cities: [{ name: 'Cardiff' }, { name: 'Swansea' }, { name: 'Newport' }, { name: 'Wrexham' }, { name: 'Bangor' }] },
      { name: 'Northern Ireland', code: 'NIR', cities: [{ name: 'Belfast' }, { name: 'Derry' }, { name: 'Lisburn' }, { name: 'Newry' }] },
    ],
  },
  {
    name: 'Australia',
    code: 'au',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Faustralia-flag-icon.svg?alt=media&token=be5244c2-f2c1-4b55-ae90-35238e640b64',
    states: [
      { name: 'Australian Capital Territory', code: 'ACT', cities: [{ name: 'Canberra' }, { name: 'Belconnen' }, { name: 'Gungahlin' }] },
      { name: 'New South Wales', code: 'NSW', cities: [{ name: 'Sydney' }, { name: 'Newcastle' }, { name: 'Wollongong' }, { name: 'Central Coast' }, { name: 'Coffs Harbour' }, { name: 'Wagga Wagga' }, { name: 'Tamworth' }, { name: 'Byron Bay' }] },
      { name: 'Northern Territory', code: 'NT', cities: [{ name: 'Darwin' }, { name: 'Palmerston' }, { name: 'Alice Springs' }, { name: 'Katherine' }] },
      { name: 'Queensland', code: 'QLD', cities: [{ name: 'Brisbane' }, { name: 'Gold Coast' }, { name: 'Sunshine Coast' }, { name: 'Townsville' }, { name: 'Cairns' }, { name: 'Toowoomba' }, { name: 'Mackay' }, { name: 'Rockhampton' }] },
      { name: 'South Australia', code: 'SA', cities: [{ name: 'Adelaide' }, { name: 'Mount Gambier' }, { name: 'Whyalla' }, { name: 'Gawler' }, { name: 'Port Lincoln' }, { name: 'Barossa Valley' }] },
      { name: 'Tasmania', code: 'TAS', cities: [{ name: 'Hobart' }, { name: 'Launceston' }, { name: 'Devonport' }, { name: 'Burnie' }] },
      { name: 'Victoria', code: 'VIC', cities: [{ name: 'Melbourne' }, { name: 'Geelong' }, { name: 'Ballarat' }, { name: 'Bendigo' }, { name: 'Shepparton' }, { name: 'Mildura' }, { name: 'Warrnambool' }] },
      { name: 'Western Australia', code: 'WA', cities: [{ name: 'Perth' }, { name: 'Rockingham' }, { name: 'Mandurah' }, { name: 'Bunbury' }, { name: 'Kalgoorlie' }, { name: 'Geraldton' }, { name: 'Albany' }, { name: 'Broome' }, { name: 'Fremantle' }, { name: 'Margaret River' }] },
    ],
  },
  {
    name: 'New Zealand',
    code: 'nz',
    flagUrl: 'https://firebasestorage.googleapis.com/v0/b/mevity-connect.firebasestorage.app/o/Icons%2Fnew-zealand-flag-icon.svg?alt=media&token=5ba9e283-9fe3-4142-814d-854d88718bbd',
    states: [
      { name: 'Auckland', code: 'AUK', cities: [{ name: 'Auckland' }, { name: 'Manukau City' }, { name: 'North Shore' }, { name: 'Waitakere' }] },
      { name: 'Bay of Plenty', code: 'BOP', cities: [{ name: 'Tauranga' }, { name: 'Rotorua' }, { name: 'Whakatane' }] },
      { name: 'Canterbury', code: 'CAN', cities: [{ name: 'Christchurch' }, { name: 'Timaru' }, { name: 'Ashburton' }] },
      { name: 'Gisborne', code: 'GIS', cities: [{ name: 'Gisborne' }] },
      { name: 'Hawke\'s Bay', code: 'HKB', cities: [{ name: 'Napier' }, { name: 'Hastings' }] },
      { name: 'Manawatū-Whanganui', code: 'MWT', cities: [{ name: 'Palmerston North' }, { name: 'Whanganui' }] },
      { name: 'Marlborough', code: 'MBH', cities: [{ name: 'Blenheim' }] },
      { name: 'Nelson', code: 'NSN', cities: [{ name: 'Nelson' }, { name: 'Richmond' }] },
      { name: 'Northland', code: 'NTL', cities: [{ name: 'Whangārei' }, { name: 'Kerikeri' }, { name: 'Paihia' }] },
      { name: 'Otago', code: 'OTA', cities: [{ name: 'Dunedin' }, { name: 'Queenstown' }, { name: 'Oamaru' }] },
      { name: 'Southland', code: 'STL', cities: [{ name: 'Invercargill' }, { name: 'Gore' }] },
      { name: 'Taranaki', code: 'TKI', cities: [{ name: 'New Plymouth' }, { name: 'Hawera' }] },
      { name: 'Waikato', code: 'WKO', cities: [{ name: 'Hamilton' }, { name: 'Taupō' }, { name: 'Cambridge' }] },
      { name: 'Wellington', code: 'WGN', cities: [{ name: 'Wellington' }, { name: 'Lower Hutt' }, { name: 'Porirua' }, { name: 'Upper Hutt' }] },
      { name: 'West Coast', code: 'WTC', cities: [{ name: 'Greymouth' }, { name: 'Hokitika' }, { name: 'Westport' }] },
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
