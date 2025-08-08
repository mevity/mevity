export type City = {
  name: string;
  population?: number;
  coordinates?: { lat: number; lng: number };
};

export type State = {
  name: string;
  code: string;
  cities: City[];
};

export type Country = {
  id?: string; // Document ID from Firestore
  name: string;
  code: string;
  flagUrl: string;
  states: State[];
};

export const countriesData: Country[] = [
  {
    name: 'United States',
    code: 'us',
    flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=US',
    states: [
      { name: 'Alabama', code: 'AL', cities: [] },
      { name: 'Alaska', code: 'AK', cities: [] },
      { name: 'Arizona', code: 'AZ', cities: [] },
      { name: 'Arkansas', code: 'AR', cities: [] },
      { name: 'California', code: 'CA', cities: [
          { name: 'Los Angeles', population: 3971883, coordinates: { lat: 34.0522, lng: -118.2437 } },
          { name: 'San Diego', population: 1409573, coordinates: { lat: 32.7157, lng: -117.1611 } },
          { name: 'San Jose', population: 1028021, coordinates: { lat: 37.3382, lng: -121.8863 } },
          { name: 'San Francisco', population: 874961, coordinates: { lat: 37.7749, lng: -122.4194 } },
        ]
      },
      { name: 'Colorado', code: 'CO', cities: [] },
      { name: 'Connecticut', code: 'CT', cities: [] },
      { name: 'Delaware', code: 'DE', cities: [] },
      { name: 'Florida', code: 'FL', cities: [] },
      { name: 'Georgia', code: 'GA', cities: [] },
      { name: 'Hawaii', code: 'HI', cities: [] },
      { name: 'Idaho', code: 'ID', cities: [] },
      { name: 'Illinois', code: 'IL', cities: [] },
      { name: 'Indiana', code: 'IN', cities: [] },
      { name: 'Iowa', code: 'IA', cities: [] },
      { name: 'Kansas', code: 'KS', cities: [] },
      { name: 'Kentucky', code: 'KY', cities: [] },
      { name: 'Louisiana', code: 'LA', cities: [] },
      { name: 'Maine', code: 'ME', cities: [] },
      { name: 'Maryland', code: 'MD', cities: [] },
      { name: 'Massachusetts', code: 'MA', cities: [] },
      { name: 'Michigan', code: 'MI', cities: [] },
      { name: 'Minnesota', code: 'MN', cities: [] },
      { name: 'Mississippi', code: 'MS', cities: [] },
      { name: 'Missouri', code: 'MO', cities: [] },
      { name: 'Montana', code: 'MT', cities: [] },
      { name: 'Nebraska', code: 'NE', cities: [] },
      { name: 'Nevada', code: 'NV', cities: [] },
      { name: 'New Hampshire', code: 'NH', cities: [] },
      { name: 'New Jersey', code: 'NJ', cities: [] },
      { name: 'New Mexico', code: 'NM', cities: [] },
      { name: 'New York', code: 'NY', cities: [] },
      { name: 'North Carolina', code: 'NC', cities: [] },
      { name: 'North Dakota', code: 'ND', cities: [] },
      { name: 'Ohio', code: 'OH', cities: [] },
      { name: 'Oklahoma', code: 'OK', cities: [] },
      { name: 'Oregon', code: 'OR', cities: [] },
      { name: 'Pennsylvania', code: 'PA', cities: [] },
      { name: 'Rhode Island', code: 'RI', cities: [] },
      { name: 'South Carolina', code: 'SC', cities: [] },
      { name: 'South Dakota', code: 'SD', cities: [] },
      { name: 'Tennessee', code: 'TN', cities: [] },
      { name: 'Texas', code: 'TX', cities: [] },
      { name: 'Utah', code: 'UT', cities: [] },
      { name: 'Vermont', code: 'VT', cities: [] },
      { name: 'Virginia', code: 'VA', cities: [] },
      { name: 'Washington', code: 'WA', cities: [] },
      { name: 'West Virginia', code: 'WV', cities: [] },
      { name: 'Wisconsin', code: 'WI', cities: [] },
      { name: 'Wyoming', code: 'WY', cities: [] },
    ],
  },
  {
    name: 'Australia',
    code: 'au',
    flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=AU',
    states: [
      { name: 'New South Wales', code: 'NSW', cities: [] },
      { name: 'Victoria', code: 'VIC', cities: [] },
      { name: 'Queensland', code: 'QLD', cities: [] },
      { name: 'Western Australia', code: 'WA', cities: [] },
      { name: 'South Australia', code: 'SA', cities: [] },
      { name: 'Tasmania', code: 'TAS', cities: [] },
      { name: 'Australian Capital Territory', code: 'ACT', cities: [] },
      { name: 'Northern Territory', code: 'NT', cities: [] },
    ],
  },
  {
    name: 'New Zealand',
    code: 'nz',
    flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=NZ',
    states: [
      { name: 'Auckland', code: 'AUK', cities: [] },
      { name: 'Wellington', code: 'WGN', cities: [] },
      { name: 'Canterbury', code: 'CAN', cities: [] },
      { name: 'Otago', code: 'OTA', cities: [] },
      { name: 'Waikato', code: 'WKO', cities: [] },
      { name: 'Bay of Plenty', code: 'BOP', cities: [] },
      { name: 'Northland', code: 'NTL', cities: [] },
    ],
  },
  {
    name: 'Canada',
    code: 'ca',
    flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=CA',
    states: [
      { name: 'Ontario', code: 'ON', cities: [] },
      { name: 'Quebec', code: 'QC', cities: [] },
      { name: 'British Columbia', code: 'BC', cities: [] },
      { name: 'Alberta', code: 'AB', cities: [] },
      { name: 'Manitoba', code: 'MB', cities: [] },
      { name: 'Saskatchewan', code: 'SK', cities: [] },
    ],
  },
  {
    name: 'United Kingdom',
    code: 'gb',
    flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=GB',
    states: [
      { name: 'England', code: 'ENG', cities: [] },
      { name: "Scotland", code: "SCT", cities: [] },
      { name: "Wales", code: "WLS", cities: [] },
      { name: "Northern Ireland", code: "NIR", cities: [] },
    ],
  },
];
