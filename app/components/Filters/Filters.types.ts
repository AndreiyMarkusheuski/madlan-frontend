import type { RoomOption } from '@/components/RoomsFilter/RoomsFilter.types';

export type FiltersForm = {
  city: string;
  type: string;
  wishes: string;
  rooms: RoomOption[];
  roomsSeparate: boolean;
  minPrice: string;
  maxPrice: string;
  minArea: string;
  maxArea: string;
};

export type FiltersProps = {
  onSearch: (filters: FiltersForm) => void;
};