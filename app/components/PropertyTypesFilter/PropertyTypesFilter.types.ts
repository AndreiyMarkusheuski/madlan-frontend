import type {
    PROPERTY_TYPES,
  } from './PropertyTypesFilter.constants';
  
  export type PropertyType =
    (typeof PROPERTY_TYPES)[number];
  
  export interface PropertyTypesFilterProps {
    value: readonly PropertyType[];
    onChange: (value: PropertyType[]) => void;
    className?: string;
  }