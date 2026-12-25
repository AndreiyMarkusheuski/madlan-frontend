import type { Listing } from '@/types/listings.types';

export const MOCK_LISTINGS: Listing[] = [
  {
    id: '1',
    city: 'חולון',
    type: 'דירה',
    priceNis: 1850000,
    rooms: 3,
    areaSqm: 75,
    recommendation: {
      rank: 1,
      reason: 'מחיר אטרקטיבי ביחס לנכסים דומים באזור.',
    },
  },
  {
    id: '2',
    city: 'חולון',
    type: 'דירה',
    priceNis: 2100000,
    rooms: 2.5,
    areaSqm: 65,
    recommendation: {
      rank: 2,
      reason: 'מיקום טוב ופוטנציאל השקעה.',
    },
  },
  {
    id: '3',
    city: 'חולון',
    type: 'דירה',
    priceNis: 1650000,
    rooms: 2,
    areaSqm: 52,
    recommendation: null,
  },
  {
    id: '4',
    city: 'חולון',
    type: 'דירה',
    priceNis: 2400000,
    rooms: 3,
    areaSqm: 85,
    recommendation: null,
  },
];