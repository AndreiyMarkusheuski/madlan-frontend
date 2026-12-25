import type { FiltersForm } from './Filters.types';

export const DEFAULT_FILTERS: FiltersForm = {
  city: '',
  propertyTypes: [],
  rooms: [],
  minPrice: '',
  maxPrice: '',
  minArea: '',
  maxArea: '',
  wishes: '',
};

export const SCROLL_THRESHOLD = 24;