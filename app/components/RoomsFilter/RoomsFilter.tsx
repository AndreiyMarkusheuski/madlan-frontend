import { useEffect, useId, useRef, useState } from 'react';

import { Button } from '@/components/Button/Button';

import type {
  RoomOption,
  RoomsFilterProps,
  RoomsFilterValue,
} from './RoomsFilter.types';

import { ROOM_OPTIONS } from './RoomsFilter.constants';

import './RoomsFilter.scss';

const DEFAULT_VALUE: RoomsFilterValue = {
  rooms: [],
  separate: false,
};

export default function RoomsFilter({
  value,
  onChange,
  label = 'מספר חדרים',
  placeholder = 'בחרו מספר חדרים',
  className = '',
}: RoomsFilterProps) {
  const [open, setOpen] = useState(false);

  const [internalValue, setInternalValue] =
    useState<RoomsFilterValue>(DEFAULT_VALUE);

  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLButtonElement>(null);

  const id = useId();

  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const dropdownId = `${id}-dropdown`;

  const state = value ?? internalValue;

  const selectedRooms = ROOM_OPTIONS.filter(room =>
    state.rooms.includes(room)
  );

  const hasValue = selectedRooms.length > 0;

  const fieldText = hasValue
    ? `${selectedRooms.join(', ')} חדרים`
    : placeholder;

  useEffect(() => {
    if (!open) return;

    const handleClick = (event: MouseEvent) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        fieldRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handleClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const update = (next: RoomsFilterValue) => {
    if (value === undefined) {
      setInternalValue(next);
    }

    onChange?.(next);
  };

  const toggleRoom = (option: RoomOption) => {
    const rooms = state.rooms.includes(option)
      ? state.rooms.filter(room => room !== option)
      : [...state.rooms, option];

    update({
      ...state,
      rooms: ROOM_OPTIONS.filter(room => rooms.includes(room)),
    });
  };

  const toggleSeparate = () => {
    update({
      ...state,
      separate: !state.separate,
    });
  };

  const fieldClassName = [
    'rooms-filter__field',
    open && 'rooms-filter__field--open',
    !hasValue && 'rooms-filter__field--placeholder',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={rootRef}
      className={`rooms-filter ${className}`.trim()}
      dir="rtl"
    >
      <span
        id={labelId}
        className="rooms-filter__label"
      >
        {label}
      </span>

      <button
        ref={fieldRef}
        type="button"
        className={fieldClassName}
        aria-expanded={open}
        aria-controls={open ? dropdownId : undefined}
        aria-labelledby={`${labelId} ${valueId}`}
        onClick={() => setOpen(previous => !previous)}
      >
        <span
          id={valueId}
          className="rooms-filter__text"
        >
          {fieldText}
        </span>

        <svg
          className="rooms-filter__chevron"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          id={dropdownId}
          className="rooms-filter__dropdown"
          role="group"
          aria-labelledby={labelId}
        >
          <div className="rooms-filter__chips">
            {ROOM_OPTIONS.map(option => (
              <Button
                key={option}
                variant="chip"
                active={state.rooms.includes(option)}
                dir="ltr"
                onClick={() => toggleRoom(option)}
              >
                {option}
              </Button>
            ))}
          </div>

          <div
            className="rooms-filter__separator"
            aria-hidden="true"
          />

          <Button
            variant="chip"
            active={state.separate}
            className="rooms-filter__separate"
            onClick={toggleSeparate}
          >
            כל החדרים נפרדים
          </Button>
        </div>
      )}
    </div>
  );
}