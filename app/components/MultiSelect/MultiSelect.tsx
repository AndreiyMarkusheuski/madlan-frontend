'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

import type { MultiSelectProps } from './MultiSelect.types';

import './MultiSelect.scss';

export function MultiSelect<T extends string>({
  options,
  value,
  onChange,
  label,
  placeholder,
  formatSelection,
  columns = 2,
  className = '',
}: MultiSelectProps<T>) {
  const [open, setOpen] = useState(false);

  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLButtonElement>(null);

  const id = useId();

  const labelId = `${id}-label`;
  const valueId = `${id}-value`;
  const dropdownId = `${id}-dropdown`;

  const selectedOptions = options.filter(option =>
    value.includes(option.value),
  );

  const hasValue = selectedOptions.length > 0;

  const selectedText = selectedOptions
    .map(option => option.label)
    .join(', ');

  const fieldText = !hasValue
    ? placeholder
    : selectedOptions.length > 2 && formatSelection
      ? formatSelection(selectedOptions.length)
      : selectedText;

  useEffect(() => {
    if (!open) return;

    const handleClick = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;

      if (
        event.target instanceof Node &&
        rootRef.current?.contains(event.target)
      ) {
        event.preventDefault();

        setOpen(false);
        fieldRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', handleClick);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('pointerdown', handleClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const toggleOption = (option: T) => {
    const next = value.includes(option)
      ? value.filter(item => item !== option)
      : [...value, option];

    onChange(
      options
        .filter(item => next.includes(item.value))
        .map(item => item.value),
    );
  };

  const fieldClassName = [
    'multi-select__field',
    open && 'multi-select__field--open',
    !hasValue && 'multi-select__field--placeholder',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={rootRef}
      className={`multi-select ${className}`.trim()}
      dir="rtl"
      onBlur={event => {
        if (
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setOpen(false);
        }
      }}
    >
      <span
        id={labelId}
        className="multi-select__label"
      >
        {label}
      </span>

      <button
        ref={fieldRef}
        type="button"
        className={fieldClassName}
        title={hasValue ? selectedText : placeholder}
        aria-expanded={open}
        aria-controls={open ? dropdownId : undefined}
        aria-labelledby={`${labelId} ${valueId}`}
        onClick={() => setOpen(previous => !previous)}
      >
        <span
          id={valueId}
          className="multi-select__text"
        >
          {fieldText}
        </span>

        <svg
          className="multi-select__chevron"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          id={dropdownId}
          className="multi-select__dropdown"
          role="group"
          aria-labelledby={labelId}
        >
          <div
            className="multi-select__options"
            style={{
              gridTemplateColumns:
                `repeat(${columns}, minmax(0, 1fr))`,
            }}
          >
            {options.map(option => {
              const selected = value.includes(option.value);

              return (
                <button
                  key={option.value}
                  type="button"
                  className={[
                    'multi-select__option',
                    selected && 'multi-select__option--active',
                  ].filter(Boolean).join(' ')}
                  aria-pressed={selected}
                  onClick={() => toggleOption(option.value)}
                >
                  <bdi>{option.label}</bdi>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}