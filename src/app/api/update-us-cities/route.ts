
'use server';

import { db } from '@/lib/firebase';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { NextResponse } from 'next/server';
import type { Country, State } from '@/lib/mock-data';

const usStates: State[] = [
  {
    name: "Alabama",
    code: "AL",
    cities: [{ name: "Birmingham" }, { name: "Montgomery" }, { name: "Mobile" }, { name: "Huntsville" }],
  },
  {
    name: "Alaska",
    code: "AK",
    cities: [{ name: "Anchorage" }, { name: "Fairbanks" }, { name: "Juneau" }],
  },
  {
    name: "Arizona",
    code: "AZ",
    cities: [{ name: "Phoenix" }, { name: "Tucson" }, { name: "Mesa" }, { name: "Chandler" }, { name: "Scottsdale" }],
  },
  {
    name: "Arkansas",
    code: "AR",
    cities: [{ name: "Little Rock" }, { name: "Fort Smith" }, { name: "Fayetteville" }],
  },
  {
    name: "California",
    code: "CA",
    cities: [{ name: "Los Angeles" }, { name: "San Diego" }, { name: "San Jose" }, { name: "San Francisco" }, { name: "Fresno" }, { name: "Sacramento" }],
  },
  {
    name: "Colorado",
    code: "CO",
    cities: [{ name: "Denver" }, { name: "Colorado Springs" }, { name: "Aurora" }, { name: "Fort Collins" }, { name: "Lakewood" }],
  },
  {
    name: "Connecticut",
    code: "CT",
    cities: [{ name: "Bridgeport" }, { name: "New Haven" }, { name: "Stamford" }, { name: "Hartford" }],
  },
  {
    name: "Delaware",
    code: "DE",
    cities: [{ name: "Wilmington" }, { name: "Dover" }],
  },
  {
    name: "Florida",
    code: "FL",
    cities: [{ name: "Jacksonville" }, { name: "Miami" }, { name: "Tampa" }, { name: "Orlando" }, { name: "St. Petersburg" }],
  },
  {
    name: "Georgia",
    code: "GA",
    cities: [{ name: "Atlanta" }, { name: "Augusta" }, { name: "Columbus" }, { name: "Macon" }, { name: "Savannah" }],
  },
  {
    name: "Hawaii",
    code: "HI",
    cities: [{ name: "Honolulu" }],
  },
  {
    name: "Idaho",
    code: "ID",
    cities: [{ name: "Boise" }],
  },
  {
    name: "Illinois",
    code: "IL",
    cities: [{ name: "Chicago" }, { name: "Aurora" }, { name: "Joliet" }, { name: "Naperville" }, { name: "Rockford" }],
  },
  {
    name: "Indiana",
    code: "IN",
    cities: [{ name: "Indianapolis" }, { name: "Fort Wayne" }, { name: "Evansville" }, { name: "South Bend" }],
  },
  {
    name: "Iowa",
    code: "IA",
    cities: [{ name: "Des Moines" }, { name: "Cedar Rapids" }],
  },
  {
    name: "Kansas",
    code: "KS",
    cities: [{ name: "Wichita" }, { name: "Overland Park" }, { name: "Kansas City" }],
  },
  {
    name: "Kentucky",
    code: "KY",
    cities: [{ name: "Louisville" }, { name: "Lexington" }],
  },
  {
    name: "Louisiana",
    code: "LA",
    cities: [{ name: "New Orleans" }, { name: "Baton Rouge" }, { name: "Shreveport" }],
  },
  {
    name: "Maine",
    code: "ME",
    cities: [{ name: "Portland" }],
  },
  {
    name: "Maryland",
    code: "MD",
    cities: [{ name: "Baltimore" }],
  },
  {
    name: "Massachusetts",
    code: "MA",
    cities: [{ name: "Boston" }, { name: "Worcester" }, { name: "Springfield" }],
  },
  {
    name: "Michigan",
    code: "MI",
    cities: [{ name: "Detroit" }, { name: "Grand Rapids" }, { name: "Warren" }],
  },
  {
    name: "Minnesota",
    code: "MN",
    cities: [{ name: "Minneapolis" }, { name: "St. Paul" }],
  },
  {
    name: "Mississippi",
    code: "MS",
    cities: [{ name: "Jackson" }],
  },
  {
    name: "Missouri",
    code: "MO",
    cities: [{ name: "Kansas City" }, { name: "St. Louis" }],
  },
  {
    name: "Montana",
    code: "MT",
    cities: [{ name: "Billings" }],
  },
  {
    name: "Nebraska",
    code: "NE",
    cities: [{ name: "Omaha" }, { name: "Lincoln" }],
  },
  {
    name: "Nevada",
    code: "NV",
    cities: [{ name: "Las Vegas" }, { name: "Henderson" }, { name: "Reno" }],
  },
  {
    name: "New Hampshire",
    code: "NH",
    cities: [{ name: "Manchester" }],
  },
  {
    name: "New Jersey",
    code: "NJ",
    cities: [{ name: "Newark" }, { name: "Jersey City" }],
  },
  {
    name: "New Mexico",
    code: "NM",
    cities: [{ name: "Albuquerque" }],
  },
  {
    name: "New York",
    code: "NY",
    cities: [{ name: "New York" }, { name: "Buffalo" }, { name: "Rochester" }, { name: "Yonkers" }, { name: "Syracuse" }],
  },
  {
    name: "North Carolina",
    code: "NC",
    cities: [{ name: "Charlotte" }, { name: "Raleigh" }, { name: "Greensboro" }, { name: "Durham" }],
  },
  {
    name: "North Dakota",
    code: "ND",
    cities: [{ name: "Fargo" }],
  },
  {
    name: "Ohio",
    code: "OH",
    cities: [{ name: "Columbus" }, { name: "Cleveland" }, { name: "Cincinnati" }],
  },
  {
    name: "Oklahoma",
    code: "OK",
    cities: [{ name: "Oklahoma City" }, { name: "Tulsa" }],
  },
  {
    name: "Oregon",
    code: "OR",
    cities: [{ name: "Portland" }, { name: "Salem" }],
  },
  {
    name: "Pennsylvania",
    code: "PA",
    cities: [{ name: "Philadelphia" }, { name: "Pittsburgh" }],
  },
  {
    name: "Rhode Island",
    code: "RI",
    cities: [{ name: "Providence" }],
  },
  {
    name: "South Carolina",
    code: "SC",
    cities: [{ name: "Charleston" }, { name: "Columbia" }],
  },
  {
    name: "South Dakota",
    code: "SD",
    cities: [{ name: "Sioux Falls" }],
  },
  {
    name: "Tennessee",
    code: "TN",
    cities: [{ name: "Nashville" }, { name: "Memphis" }],
  },
  {
    name: "Texas",
    code: "TX",
    cities: [{ name: "Houston" }, { name: "San Antonio" }, { name: "Dallas" }, { name: "Austin" }, { name: "Fort Worth" }],
  },
  {
    name: "Utah",
    code: "UT",
    cities: [{ name: "Salt Lake City" }],
  },
  {
    name: "Vermont",
    code: "VT",
    cities: [{ name: "Burlington" }],
  },
  {
    name: "Virginia",
    code: "VA",
    cities: [{ name: "Virginia Beach" }, { name: "Norfolk" }],
  },
  {
    name: "Washington",
    code: "WA",
    cities: [{ name: "Seattle" }, { name: "Spokane" }, { name: "Tacoma" }],
  },
  {
    name: "West Virginia",
    code: "WV",
    cities: [{ name: "Charleston" }],
  },
  {
    name: "Wisconsin",
    code: "WI",
    cities: [{ name: "Milwaukee" }, { name: "Madison" }],
  },
  {
    name: "Wyoming",
    code: "WY",
    cities: [{ name: "Cheyenne" }],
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
