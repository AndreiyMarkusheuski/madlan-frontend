import type {
  RoomOption,
} from '@/components/RoomsFilter/RoomsFilter.types';

import type {
  PropertyType,
} from '@/components/PropertyTypesFilter/PropertyTypesFilter.types';

export interface FiltersForm {
  city: string;
  propertyTypes: PropertyType[];
  rooms: RoomOption[];
  minPrice: string;
  maxPrice: string;
  minArea: string;
  maxArea: string;
  wishes: string;
}

export interface FiltersProps {
  onSearch: (filters: FiltersForm) => void;
}