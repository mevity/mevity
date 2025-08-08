
'use server';

import { db } from '@/lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { NextResponse } from 'next/server';
import type { Country, State } from '@/lib/mock-data';

const usStates: State[] = [
  {
    name: "Alabama",
    code: "AL",
    cities: [{ name: "Birmingham" }, { name: "Montgomery" }, { name: "Mobile" }, { name: "Huntsville" }, { name: "Tuscaloosa" }, { name: "Hoover" }, { name: "Dothan" }],
  },
  {
    name: "Alaska",
    code: "AK",
    cities: [{ name: "Anchorage" }, { name: "Fairbanks" }, { name: "Juneau" }, { name: "Wasilla" }, { name: "Sitka" }],
  },
  {
    name: "Arizona",
    code: "AZ",
    cities: [{ name: "Phoenix" }, { name: "Tucson" }, { name: "Mesa" }, { name: "Chandler" }, { name: "Scottsdale" }, { name: "Glendale" }, { name: "Gilbert" }, { name: "Tempe" }, { name: "Peoria" }, { name: "Surprise" }],
  },
  {
    name: "Arkansas",
    code: "AR",
    cities: [{ name: "Little Rock" }, { name: "Fort Smith" }, { name: "Fayetteville" }, { name: "Springdale" }, { name: "Jonesboro" }, { name: "Conway" }],
  },
  {
    name: "California",
    code: "CA",
    cities: [{ name: "Los Angeles" }, { name: "San Diego" }, { name: "San Jose" }, { name: "San Francisco" }, { name: "Fresno" }, { name: "Sacramento" }, { name: "Long Beach" }, { name: "Oakland" }, { name: "Bakersfield" }, { name: "Anaheim" }, { name: "Santa Ana" }, { name: "Riverside" }, { name: "Stockton" }, { name: "Irvine" }],
  },
  {
    name: "Colorado",
    code: "CO",
    cities: [{ name: "Denver" }, { name: "Colorado Springs" }, { name: "Aurora" }, { name: "Fort Collins" }, { name: "Lakewood" }, { name: "Thornton" }, { name: "Arvada" }, { name: "Westminster" }, { name: "Pueblo" }, { name: "Boulder" }],
  },
  {
    name: "Connecticut",
    code: "CT",
    cities: [{ name: "Bridgeport" }, { name: "New Haven" }, { name: "Stamford" }, { name: "Hartford" }, { name: "Waterbury" }, { name: "Norwalk" }, { name: "Danbury" }],
  },
  {
    name: "Delaware",
    code: "DE",
    cities: [{ name: "Wilmington" }, { name: "Dover" }, { name: "Newark" }],
  },
  {
    name: "Florida",
    code: "FL",
    cities: [{ name: "Jacksonville" }, { name: "Miami" }, { name: "Tampa" }, { name: "Orlando" }, { name: "St. Petersburg" }, { name: "Hialeah" }, { name: "Fort Lauderdale" }, { name: "Tallahassee" }, { name: "Port St. Lucie" }, { name: "Cape Coral" }],
  },
  {
    name: "Georgia",
    code: "GA",
    cities: [{ name: "Atlanta" }, { name: "Augusta" }, { name: "Columbus" }, { name: "Macon" }, { name: "Savannah" }, { name: "Athens" }, { name: "Sandy Springs" }, { name: "Roswell" }],
  },
  {
    name: "Hawaii",
    code: "HI",
    cities: [{ name: "Honolulu" }, { name: "East Honolulu" }, { name: "Pearl City" }, { name: "Hilo" }],
  },
  {
    name: "Idaho",
    code: "ID",
    cities: [{ name: "Boise" }, { name: "Meridian" }, { name: "Nampa" }, { name: "Idaho Falls" }],
  },
  {
    name: "Illinois",
    code: "IL",
    cities: [{ name: "Chicago" }, { name: "Aurora" }, { name: "Joliet" }, { name: "Naperville" }, { name: "Rockford" }, { name: "Springfield" }, { name: "Peoria" }, { name: "Elgin" }],
  },
  {
    name: "Indiana",
    code: "IN",
    cities: [{ name: "Indianapolis" }, { name: "Fort Wayne" }, { name: "Evansville" }, { name: "South Bend" }, { name: "Carmel" }, { name: "Fishers" }, { name: "Bloomington" }],
  },
  {
    name: "Iowa",
    code: "IA",
    cities: [{ name: "Des Moines" }, { name: "Cedar Rapids" }, { name: "Davenport" }, { name: "Sioux City" }, { name: "Iowa City" }],
  },
  {
    name: "Kansas",
    code: "KS",
    cities: [{ name: "Wichita" }, { name: "Overland Park" }, { name: "Kansas City" }, { name: "Topeka" }, { name: "Olathe" }, { name: "Lawrence" }],
  },
  {
    name: "Kentucky",
    code: "KY",
    cities: [{ name: "Louisville" }, { name: "Lexington" }, { name: "Bowling Green" }, { name: "Owensboro" }, { name: "Covington" }],
  },
  {
    name: "Louisiana",
    code: "LA",
    cities: [{ name: "New Orleans" }, { name: "Baton Rouge" }, { name: "Shreveport" }, { name: "Lafayette" }, { name: "Lake Charles" }],
  },
  {
    name: "Maine",
    code: "ME",
    cities: [{ name: "Portland" }, { name: "Lewiston" }, { name: "Bangor" }],
  },
  {
    name: "Maryland",
    code: "MD",
    cities: [{ name: "Baltimore" }, { name: "Columbia" }, { name: "Germantown" }, { name: "Silver Spring" }, { name: "Waldorf" }, { name: "Frederick" }],
  },
  {
    name: "Massachusetts",
    code: "MA",
    cities: [{ name: "Boston" }, { name: "Worcester" }, { name: "Springfield" }, { name: "Cambridge" }, { name: "Lowell" }, { name: "Brockton" }, { name: "New Bedford" }],
  },
  {
    name: "Michigan",
    code: "MI",
    cities: [{ name: "Detroit" }, { name: "Grand Rapids" }, { name: "Warren" }, { name: "Sterling Heights" }, { name: "Ann Arbor" }, { name: "Lansing" }, { name: "Flint" }],
  },
  {
    name: "Minnesota",
    code: "MN",
    cities: [{ name: "Minneapolis" }, { name: "St. Paul" }, { name: "Rochester" }, { name: "Duluth" }, { name: "Bloomington" }, { name: "Brooklyn Park" }],
  },
  {
    name: "Mississippi",
    code: "MS",
    cities: [{ name: "Jackson" }, { name: "Gulfport" }, { name: "Southaven" }, { name: "Hattiesburg" }],
  },
  {
    name: "Missouri",
    code: "MO",
    cities: [{ name: "Kansas City" }, { name: "St. Louis" }, { name: "Springfield" }, { name: "Columbia" }, { name: "Independence" }, { name: "Lee's Summit" }],
  },
  {
    name: "Montana",
    code: "MT",
    cities: [{ name: "Billings" }, { name: "Missoula" }, { name: "Great Falls" }, { name: "Bozeman" }],
  },
  {
    name: "Nebraska",
    code: "NE",
    cities: [{ name: "Omaha" }, { name: "Lincoln" }, { name: "Bellevue" }, { name: "Grand Island" }],
  },
  {
    name: "Nevada",
    code: "NV",
    cities: [{ name: "Las Vegas" }, { name: "Henderson" }, { name: "Reno" }, { name: "North Las Vegas" }, { name: "Sparks" }, { name: "Carson City" }],
  },
  {
    name: "New Hampshire",
    code: "NH",
    cities: [{ name: "Manchester" }, { name: "Nashua" }, { name: "Concord" }],
  },
  {
    name: "New Jersey",
    code: "NJ",
    cities: [{ name: "Newark" }, { name: "Jersey City" }, { name: "Paterson" }, { name: "Elizabeth" }, { name: "Edison" }, { name: "Woodbridge" }],
  },
  {
    name: "New Mexico",
    code: "NM",
    cities: [{ name: "Albuquerque" }, { name: "Las Cruces" }, { name: "Rio Rancho" }, { name: "Santa Fe" }],
  },
  {
    name: "New York",
    code: "NY",
    cities: [{ name: "New York" }, { name: "Buffalo" }, { name: "Rochester" }, { name: "Yonkers" }, { name: "Syracuse" }, { name: "Albany" }, { name: "New Rochelle" }],
  },
  {
    name: "North Carolina",
    code: "NC",
    cities: [{ name: "Charlotte" }, { name: "Raleigh" }, { name: "Greensboro" }, { name: "Durham" }, { name: "Winston-Salem" }, { name: "Fayetteville" }, { name: "Cary" }, { name: "Wilmington" }],
  },
  {
    name: "North Dakota",
    code: "ND",
    cities: [{ name: "Fargo" }, { name: "Bismarck" }, { name: "Grand Forks" }, { name: "Minot" }],
  },
  {
    name: "Ohio",
    code: "OH",
    cities: [{ name: "Columbus" }, { name: "Cleveland" }, { name: "Cincinnati" }, { name: "Toledo" }, { name: "Akron" }, { name: "Dayton" }],
  },
  {
    name: "Oklahoma",
    code: "OK",
    cities: [{ name: "Oklahoma City" }, { name: "Tulsa" }, { name: "Norman" }, { name: "Broken Arrow" }, { name: "Edmond" }],
  },
  {
    name: "Oregon",
    code: "OR",
    cities: [{ name: "Portland" }, { name: "Salem" }, { name: "Eugene" }, { name: "Gresham" }, { name: "Hillsboro" }, { name: "Beaverton" }],
  },
  {
    name: "Pennsylvania",
    code: "PA",
    cities: [{ name: "Philadelphia" }, { name: "Pittsburgh" }, { name: "Allentown" }, { name: "Erie" }, { name: "Reading" }, { name: "Scranton" }],
  },
  {
    name: "Rhode Island",
    code: "RI",
    cities: [{ name: "Providence" }, { name: "Cranston" }, { name: "Warwick" }, { name: "Pawtucket" }],
  },
  {
    name: "South Carolina",
    code: "SC",
    cities: [{ name: "Charleston" }, { name: "Columbia" }, { name: "North Charleston" }, { name: "Mount Pleasant" }, { name: "Rock Hill" }],
  },
  {
    name: "South Dakota",
    code: "SD",
    cities: [{ name: "Sioux Falls" }, { name: "Rapid City" }],
  },
  {
    name: "Tennessee",
    code: "TN",
    cities: [{ name: "Nashville" }, { name: "Memphis" }, { name: "Knoxville" }, { name: "Chattanooga" }, { name: "Clarksville" }, { name: "Murfreesboro" }],
  },
  {
    name: "Texas",
    code: "TX",
    cities: [{ name: "Houston" }, { name: "San Antonio" }, { name: "Dallas" }, { name: "Austin" }, { name: "Fort Worth" }, { name: "El Paso" }, { name: "Arlington" }, { name: "Corpus Christi" }, { name: "Plano" }, { name: "Laredo" }],
  },
  {
    name: "Utah",
    code: "UT",
    cities: [{ name: "Salt Lake City" }, { name: "West Valley City" }, { name: "Provo" }, { name: "West Jordan" }, { name: "Orem" }],
  },
  {
    name: "Vermont",
    code: "VT",
    cities: [{ name: "Burlington" }, { name: "Essex" }, { name: "South Burlington" }],
  },
  {
    name: "Virginia",
    code: "VA",
    cities: [{ name: "Virginia Beach" }, { name: "Norfolk" }, { name: "Chesapeake" }, { name: "Richmond" }, { name: "Newport News" }, { name: "Alexandria" }, { name: "Hampton" }],
  },
  {
    name: "Washington",
    code: "WA",
    cities: [{ name: "Seattle" }, { name: "Spokane" }, { name: "Tacoma" }, { name: "Vancouver" }, { name: "Bellevue" }, { name: "Kent" }, { name: "Everett" }],
  },
  {
    name: "West Virginia",
    code: "WV",
    cities: [{ name: "Charleston" }, { name: "Huntington" }, { name: "Morgantown" }],
  },
  {
    name: "Wisconsin",
    code: "WI",
    cities: [{ name: "Milwaukee" }, { name: "Madison" }, { name: "Green Bay" }, { name: "Kenosha" }, { name: "Racine" }],
  },
  {
    name: "Wyoming",
    code: "WY",
    cities: [{ name: "Cheyenne" }, { name: "Casper" }],
  },
];

export async function GET() {
  try {
    const countryRef = doc(db, 'countries', 'us');
    const countryDoc = await getDoc(countryRef);

    if (!countryDoc.exists()) {
      return NextResponse.json({ error: 'US data not found' }, { status: 404 });
    }

    const countryData = countryDoc.data() as Country;
    
    await updateDoc(countryRef, {
      states: usStates
    });

    return NextResponse.json({ message: 'US city data updated successfully!' });
  } catch (error) {
    console.error('Error updating US city data:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred';
    return NextResponse.json({ error: 'Failed to update US city data', details: errorMessage }, { status: 500 });
  }
}
