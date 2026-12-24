import type { FiltersForm } from './Filters.types';

const isValidInteger = (value: string): boolean =>
  /^\d+$/.test(value) && Number.isSafeInteger(Number(value));

export function validateFilters(form: FiltersForm): string {
  const {
    city,
    rooms,
    minPrice,
    maxPrice,
    minArea,
    maxArea,
  } = form;

  if (
    !city.trim() ||
    !rooms.length ||
    !isValidInteger(maxPrice) ||
    Number(maxPrice) <= 0 ||
    (
      minPrice !== '' &&
      (
        !isValidInteger(minPrice) ||
        Number(minPrice) > Number(maxPrice)
      )
    )
  ) {
    return 'יש למלא עיר, לבחור חדרים ולהזין טווח מחירים תקין בשקלים שלמים.';
  }

  if (
    (
      minArea !== '' &&
      (!isValidInteger(minArea) || Number(minArea) <= 0)
    ) ||
    (
      maxArea !== '' &&
      (!isValidInteger(maxArea) || Number(maxArea) <= 0)
    ) ||
    (
      minArea !== '' &&
      maxArea !== '' &&
      Number(minArea) > Number(maxArea)
    )
  ) {
    return 'יש להזין טווח שטח תקין במטרים רבועים שלמים.';
  }

  return '';
}