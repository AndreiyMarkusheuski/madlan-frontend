import { MultiSelect } from '@/components/MultiSelect/MultiSelect';

import { ROOM_OPTIONS } from './RoomsFilter.constants';

import type { RoomsFilterProps } from './RoomsFilter.types';

const OPTIONS = ROOM_OPTIONS.map(room => ({
  value: room,
  label: room,
}));

export default function RoomsFilter({
  value,
  onChange,
  label = 'מספר חדרים',
  placeholder = 'כל מספרי החדרים',
  className,
}: RoomsFilterProps) {
  return (
    <MultiSelect
      label={label}
      placeholder={placeholder}
      options={OPTIONS}
      value={value}
      onChange={onChange}
      formatSelection={count => `${count} אפשרויות נבחרו`}
      columns={4}
      className={className}
    />
  );
}