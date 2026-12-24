import type { FiltersForm } from './Filters.types';

export const DEFAULT_FILTERS: FiltersForm = {
  city: 'חולון',
  type: 'דירה',
  wishes: '',
  rooms: ['2', '2.5', '3'],
  roomsSeparate: false,
  minPrice: '',
  maxPrice: '2500000',
  minArea: '',
  maxArea: '',
};

export const PROPERTY_TYPES = [
  { value: 'דירה', label: 'דירה' },
  { value: 'בית', label: 'בית' },
];