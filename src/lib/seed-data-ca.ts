
import type { Country } from './mock-data';

export const countryDataCA: Omit<Country, 'id'> = {
  name: 'Canada',
  code: 'ca',
  flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=CA',
  states: [
    {
      name: 'Ontario',
      code: 'ON',
      cities: [
        { name: 'Toronto' },
        { name: 'Ottawa' },
        { name: 'Mississauga' },
        { name: 'Hamilton' },
        { name: 'Brampton' },
        { name: 'London' },
      ],
    },
    {
      name: 'Quebec',
      code: 'QC',
      cities: [
        { name: 'Montreal' },
        { name: 'Quebec City' },
        { name: 'Laval' },
        { name: 'Gatineau' },
        { name: 'Longueuil' },
      ],
    },
    {
      name: 'British Columbia',
      code: 'BC',
      cities: [
        { name: 'Vancouver' },
        { name: 'Victoria' },
        { name: 'Surrey' },
        { name: 'Burnaby' },
        { name: 'Richmond' },
      ],
    },
    {
      name: 'Alberta',
      code: 'AB',
      cities: [
        { name: 'Calgary' },
        { name: 'Edmonton' },
        { name: 'Red Deer' },
        { name: 'Lethbridge' },
        { name: 'St. Albert' },
      ],
    },
    {
      name: 'Manitoba',
      code: 'MB',
      cities: [
        { name: 'Winnipeg' },
        { name: 'Brandon' },
      ],
    },
    {
      name: 'Saskatchewan',
      code: 'SK',
      cities: [
        { name: 'Saskatoon' },
        { name: 'Regina' },
      ],
    },
    {
      name: 'Nova Scotia',
      code: 'NS',
      cities: [
        { name: 'Halifax' },
      ],
    },
    {
      name: 'New Brunswick',
      code: 'NB',
      cities: [
        { name: 'Moncton' },
        { name: 'Saint John' },
        { name: 'Fredericton' },
      ],
    },
    {
      name: 'Newfoundland and Labrador',
      code: 'NL',
      cities: [
        { name: 'St. John\'s' },
      ],
    },
    {
      name: 'Prince Edward Island',
      code: 'PE',
      cities: [
        { name: 'Charlottetown' },
      ],
    },
    {
      name: 'Northwest Territories',
      code: 'NT',
      cities: [
        { name: 'Yellowknife' },
      ],
    },
    {
      name: 'Yukon',
      code: 'YT',
      cities: [
        { name: 'Whitehorse' },
      ],
    },
    {
      name: 'Nunavut',
      code: 'NU',
      cities: [
        { name: 'Iqaluit' },
      ],
    },
  ],
};
