
import type { Country } from '@/lib/mock-data';

export const countryDataAU: Omit<Country, 'id'> = {
  name: 'Australia',
  code: 'au',
  flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=AU',
  states: [
    { name: 'Australian Capital Territory', code: 'ACT', cities: [{ name: 'Canberra' }] },
    { name: 'New South Wales', code: 'NSW', cities: [{ name: 'Sydney' }, { name: 'Newcastle' }, { name: 'Wollongong' }] },
    { name: 'Northern Territory', code: 'NT', cities: [{ name: 'Darwin' }] },
    { name: 'Queensland', code: 'QLD', cities: [{ name: 'Brisbane' }, { name: 'Gold Coast' }, { name: 'Sunshine Coast' }] },
    { name: 'South Australia', code: 'SA', cities: [{ name: 'Adelaide' }] },
    { name: 'Tasmania', code: 'TAS', cities: [{ name: 'Hobart' }, { name: 'Launceston' }] },
    { name: 'Victoria', code: 'VIC', cities: [{ name: 'Melbourne' }, { name: 'Geelong' }] },
    { name: 'Western Australia', code: 'WA', cities: [{ name: 'Perth' }, { name: 'Fremantle' }] },
  ],
};
