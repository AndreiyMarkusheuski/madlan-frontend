'use client';

import { useId, useState } from 'react';
import type { FormEvent } from 'react';

import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import { Textarea } from '@/components/Textarea/Textarea';

import RoomsFilter from '@/components/RoomsFilter/RoomsFilter';

import {
  PropertyTypesFilter,
} from '@/components/PropertyTypesFilter/PropertyTypesFilter';

import type {
  FiltersForm,
  FiltersProps,
} from './Filters.types';

import {
  DEFAULT_FILTERS,
} from './Filters.constants';

import {
  validateFilters,
  normalizeFilters,
} from './Filters.utils';

import './Filters.scss';

export function Filters({ onSearch }: FiltersProps) {
  const [form, setForm] =
    useState<FiltersForm>(DEFAULT_FILTERS);

  const [appliedFilters, setAppliedFilters] =
    useState<FiltersForm>(DEFAULT_FILTERS);

  const [error, setError] = useState('');
  const [expanded, setExpanded] = useState(true);

  const contentId = useId();

  const activeFiltersCount = [
    Boolean(appliedFilters.city),
    appliedFilters.propertyTypes.length > 0,
    appliedFilters.rooms.length > 0,
    Boolean(appliedFilters.minPrice),
    Boolean(appliedFilters.maxPrice),
    Boolean(appliedFilters.minArea),
    Boolean(appliedFilters.maxArea),
    Boolean(appliedFilters.wishes),
  ].filter(Boolean).length;

  const setFields = (
    patch: Partial<FiltersForm>,
  ) => {
    setForm(previous => ({
      ...previous,
      ...patch,
    }));

    setError('');
  };

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const normalized = normalizeFilters(form);

    const validationError =
      validateFilters(normalized);

    setError(validationError);

    if (validationError) return;

    setForm(normalized);
    setAppliedFilters(normalized);

    onSearch(normalized);
  };

  const handleReset = () => {
    setForm(DEFAULT_FILTERS);
    setAppliedFilters(DEFAULT_FILTERS);
    setError('');

    onSearch(DEFAULT_FILTERS);
  };

  const toggleExpanded = () => {
    setExpanded(previous => !previous);
  };

  return (
    <form
      className={[
        'filters',
        !expanded && 'filters--collapsed',
      ].filter(Boolean).join(' ')}
      aria-labelledby="search-title"
      onSubmit={handleSubmit}
    >
      <header className="filters__heading">
        <div className="filters__heading-content">
          {expanded && (
            <span className="filters__step">
              01 / חיפוש
            </span>
          )}

          <h2
            id="search-title"
            className="filters__title"
          >
            חיפוש נכסים
          </h2>

          {expanded ? (
            <p className="filters__subtitle">
              הגדירו את גבולות החיפוש שלכם.
            </p>
          ) : (
            <p className="filters__subtitle">
              {activeFiltersCount > 0
                ? `${activeFiltersCount} מסננים פעילים`
                : 'כל הנכסים'}
            </p>
          )}
        </div>

        <div className="filters__heading-actions">
          {expanded && (
            <Button
              variant="ghost"
              onClick={handleReset}
            >
              איפוס הכל
            </Button>
          )}

          <Button
            variant="secondary"
            className="filters__toggle"
            aria-expanded={expanded}
            aria-controls={contentId}
            onClick={toggleExpanded}
          >
            {expanded
              ? 'הסתרת מסננים'
              : 'הצגת מסננים'}

            <svg
              className="filters__chevron"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
          </Button>
        </div>
      </header>

      <div
        id={contentId}
        className="filters__content"
        inert={!expanded}
        aria-hidden={!expanded}
      >
        <div className="filters__content-inner">
          <div className="filters__grid">
            <Input
              label="עיר"
              placeholder="כל הערים"
              value={form.city}
              onChange={city => setFields({ city })}
            />

            <PropertyTypesFilter
              value={form.propertyTypes}
              onChange={propertyTypes =>
                setFields({ propertyTypes })
              }
            />

            <RoomsFilter
              value={form.rooms}
              onChange={rooms =>
                setFields({ rooms })
              }
            />

            <Input
              label="מחיר מזערי (₪)"
              placeholder="ללא מינימום"
              inputMode="numeric"
              value={form.minPrice}
              onChange={minPrice =>
                setFields({ minPrice })
              }
            />

            <Input
              label="מחיר מרבי (₪)"
              placeholder="ללא מקסימום"
              inputMode="numeric"
              value={form.maxPrice}
              onChange={maxPrice =>
                setFields({ maxPrice })
              }
            />

            <Input
              label="שטח מזערי (מ״ר)"
              placeholder="ללא מינימום"
              inputMode="numeric"
              value={form.minArea}
              onChange={minArea =>
                setFields({ minArea })
              }
            />

            <Input
              label="שטח מרבי (מ״ר)"
              placeholder="ללא מקסימום"
              inputMode="numeric"
              value={form.maxArea}
              onChange={maxArea =>
                setFields({ maxArea })
              }
            />
          </div>

          <details className="filters__wishes">
            <summary className="filters__summary">
              רצונות נוספים (לא חובה)
            </summary>

            <Textarea
              label="מה עוד חשוב לכם?"
              placeholder="למשל: חניה פרטית, מרפסת שמש, ממ״ד, קרבה לרכבת הקלה..."
              value={form.wishes}
              onChange={wishes =>
                setFields({ wishes })
              }
            />

            <p className="filters__hint">
              ההעדפות ישמשו את ה-AI להתאמת ההמלצות
              בהתאם למה שחשוב לכם.
            </p>
          </details>

          {error && (
            <p
              className="filters__error"
              role="alert"
            >
              {error}
            </p>
          )}

          <div className="filters__actions">
            <Button
              type="submit"
              variant="primary"
              className="filters__submit"
            >
              הצגת תוצאות

              <span aria-hidden="true">←</span>
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}