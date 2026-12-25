import { MultiSelect } from '@/components/MultiSelect/MultiSelect';

import {
  PROPERTY_TYPES,
} from './PropertyTypesFilter.constants';

import type {
  PropertyTypesFilterProps,
} from './PropertyTypesFilter.types';

const OPTIONS = PROPERTY_TYPES.map(type => ({
  value: type,
  label: type,
}));

export function PropertyTypesFilter({
  value,
  onChange,
  className,
}: PropertyTypesFilterProps) {
  return (
    <MultiSelect
      label="סוג נכס"
      placeholder="כל סוגי הנכסים"
      options={OPTIONS}
      value={value}
      onChange={onChange}
      formatSelection={count => `${count} סוגי נכסים נבחרו`}
      columns={2}
      className={className}
    />
  );
}