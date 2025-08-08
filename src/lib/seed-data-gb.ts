import type { Country } from './mock-data';

export const country: Country = {
  name: 'United Kingdom',
  code: 'gb',
  flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=GB',
  states: [
    {
      name: 'England',
      code: 'ENG',
      cities: [
        { name: 'London' },
        { name: 'Manchester' },
        { name: 'Birmingham' },
        { name: 'Liverpool' },
        { name: 'Bristol' },
        { name: 'Leeds' },
        { name: 'Sheffield' },
        { name: 'Newcastle upon Tyne' },
      ],
    },
    {
      name: 'Scotland',
      code: 'SCT',
      cities: [
        { name: 'Glasgow' },
        { name: 'Edinburgh' },
        { name: 'Aberdeen' },
        { name: 'Dundee' },
      ],
    },
    {
      name: 'Wales',
      code: 'WLS',
      cities: [
        { name: 'Cardiff' },
        { name: 'Swansea' },
        { name: 'Newport' },
      ],
    },
    {
      name: 'Northern Ireland',
      code: 'NIR',
      cities: [
        { name: 'Belfast' },
        { name: 'Derry' },
      ],
    },
  ],
};
