import { API_CONFIG } from '@/config/api.config';

import type {
  FiltersForm,
} from '@/components/Filters/Filters.types';

import type {
  SearchFilters,
  ListingResultsRequest,
  ListingRecommendationsRequest,
} from '@/types/search-filters.types';

export function toSearchFilters(
  form: FiltersForm,
): SearchFilters {
  const {
    city,
    propertyTypes,
    rooms,
    minPrice,
    maxPrice,
    minArea,
    maxArea,
  } = form;

  const exactRooms = [
    ...new Set(
      rooms
        .filter(room => room !== '6+')
        .map(Number),
    ),
  ].sort((a, b) => a - b);

  const normalizedPropertyTypes = [
    ...new Set(propertyTypes),
  ].sort();

  return {
    city: city.trim() || undefined,

    propertyTypes: normalizedPropertyTypes.length
      ? normalizedPropertyTypes
      : undefined,

    rooms: exactRooms.length
      ? exactRooms
      : undefined,

    roomsAtLeast: rooms.includes('6+')
      ? 6
      : undefined,

    minPriceNis: minPrice.trim()
      ? Number(minPrice)
      : undefined,

    maxPriceNis: maxPrice.trim()
      ? Number(maxPrice)
      : undefined,

    minSizeSqm: minArea.trim()
      ? Number(minArea)
      : undefined,

    maxSizeSqm: maxArea.trim()
      ? Number(maxArea)
      : undefined,
  };
}

export function toListingResultsRequest(
  form: FiltersForm,
  page = 1,
  pageSize = API_CONFIG.pageSize,
): ListingResultsRequest {
  return {
    ...toSearchFilters(form),
    page,
    pageSize,
  };
}

export function toListingRecommendationsRequest(
  form: FiltersForm,
): ListingRecommendationsRequest {
  return {
    ...toSearchFilters(form),
    strategy: form.wishes.trim() || undefined,
  };
}