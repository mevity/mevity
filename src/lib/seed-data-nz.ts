
import type { Country } from '@/lib/mock-data';

export const countryDataNZ: Omit<Country, 'id'> = {
  name: 'New Zealand',
  code: 'nz',
  flagUrl: 'https://placehold.co/32x20/000000/FFFFFF/png?text=NZ',
  states: [
    { name: 'Auckland', code: 'AUK', cities: [{ name: 'Auckland' }] },
    { name: 'Bay of Plenty', code: 'BOP', cities: [{ name: 'Tauranga' }, { name: 'Rotorua' }] },
    { name: 'Canterbury', code: 'CAN', cities: [{ name: 'Christchurch' }, { name: 'Timaru' }] },
    { name: 'Gisborne', code: 'GIS', cities: [{ name: 'Gisborne' }] },
    { name: 'Hawke\'s Bay', code: 'HKB', cities: [{ name: 'Napier' }, { name: 'Hastings' }] },
    { name: 'Manawatū-Whanganui', code: 'MWT', cities: [{ name: 'Palmerston North' }, { name: 'Whanganui' }] },
    { name: 'Marlborough', code: 'MBH', cities: [{ name: 'Blenheim' }] },
    { name: 'Nelson', code: 'NSN', cities: [{ name: 'Nelson' }] },
    { name: 'Northland', code: 'NTL', cities: [{ name: 'Whangārei' }] },
    { name: 'Otago', code: 'OTA', cities: [{ name: 'Dunedin' }, { name: 'Queenstown' }] },
    { name: 'Southland', code: 'STL', cities: [{ name: 'Invercargill' }] },
    { name: 'Taranaki', code: 'TKI', cities: [{ name: 'New Plymouth' }] },
    { name: 'Tasman', code: 'TAS', cities: [{ name: 'Richmond' }] },
    { name: 'Waikato', code: 'WKO', cities: [{ name: 'Hamilton' }] },
    { name: 'Wellington', code: 'WGN', cities: [{ name: 'Wellington' }, { name: 'Lower Hutt' }] },
    { name: 'West Coast', code: 'WTC', cities: [{ name: 'Greymouth' }] },
  ],
};
