import type { FiltersForm } from './Filters.types';

const isPositiveInteger = (value: string): boolean =>
  /^\d+$/.test(value) &&
  Number.isSafeInteger(Number(value)) &&
  Number(value) > 0;

const isValidRange = (
  min: string,
  max: string,
): boolean => {
  if (min !== '' && !isPositiveInteger(min)) {
    return false;
  }

  if (max !== '' && !isPositiveInteger(max)) {
    return false;
  }

  if (min !== '' && max !== '') {
    return Number(min) <= Number(max);
  }

  return true;
};

export function normalizeFilters(
  form: FiltersForm,
): FiltersForm {
  return {
    ...form,
    city: form.city.trim(),
    wishes: form.wishes.trim(),
    minPrice: form.minPrice.trim(),
    maxPrice: form.maxPrice.trim(),
    minArea: form.minArea.trim(),
    maxArea: form.maxArea.trim(),
  };
}

export function validateFilters(
  form: FiltersForm,
): string {
  const {
    minPrice,
    maxPrice,
    minArea,
    maxArea,
  } = form;

  if (!isValidRange(minPrice, maxPrice)) {
    return 'יש להזין טווח מחירים תקין בשקלים שלמים.';
  }

  if (!isValidRange(minArea, maxArea)) {
    return 'יש להזין טווח שטח תקין במטרים רבועים שלמים.';
  }

  return '';
}