import { MOCK_LISTINGS } from '@/mocks/listings.mock';

import type { FiltersForm } from '@/components/Filters/Filters.types';
import type { ListingsResponse } from '@/types/listings.types';

const PAGE_SIZE = 10;
const MOCK_DELAY = 500;

export async function getListings(
  filters: FiltersForm,
  page = 1,
): Promise<ListingsResponse> {
  await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));

  const items = MOCK_LISTINGS.filter(item => {
    return (
      item.city === filters.city &&
      item.type === filters.type &&
      filters.rooms.some(room => room === String(item.rooms)) &&
      (!filters.minPrice || item.priceNis >= Number(filters.minPrice)) &&
      (!filters.maxPrice || item.priceNis <= Number(filters.maxPrice)) &&
      (!filters.minArea || item.areaSqm >= Number(filters.minArea)) &&
      (!filters.maxArea || item.areaSqm <= Number(filters.maxArea))
    );
  });

  const offset = (page - 1) * PAGE_SIZE;

  return {
    page,
    pageSize: PAGE_SIZE,
    total: items.length,
    items: items.slice(offset, offset + PAGE_SIZE),
    recommendationsAvailable: items.some(item => item.recommendation !== null),
  };
}