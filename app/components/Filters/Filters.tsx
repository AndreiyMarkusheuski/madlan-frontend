import { useState } from 'react';
import type { FormEvent } from 'react';

import { Input } from '@/components/Input/Input';
import { Button } from '@/components/Button/Button';
import { Select } from '@/components/Select/Select';
import { Textarea } from '@/components/Textarea/Textarea';
import RoomsFilter from '@/components/RoomsFilter/RoomsFilter';

import type { FiltersForm, FiltersProps } from './Filters.types';
import { DEFAULT_FILTERS, PROPERTY_TYPES } from './Filters.constants';
import { validateFilters } from './Filters.utils';

import './Filters.scss';

export function Filters({ onSearch }: FiltersProps) {
  const [form, setForm] = useState<FiltersForm>(DEFAULT_FILTERS);
  const [error, setError] = useState('');

  const setFields = (patch: Partial<FiltersForm>) => {
    setForm(prev => ({ ...prev, ...patch }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateFilters(form);

    setError(validationError);

    if (validationError) return;

    onSearch({
      ...form,
      city: form.city.trim(),
    });
  };

  const handleReset = () => {
    setForm(DEFAULT_FILTERS);
    setError('');
    onSearch(DEFAULT_FILTERS);
  };

  return (
    <form
      className="filters"
      aria-labelledby="search-title"
      onSubmit={handleSubmit}
    >
      <header className="filters__heading">
        <div>
          <span className="filters__step">
            01 / חיפוש
          </span>

          <h2 id="search-title" className="filters__title">
            חיפוש נכסים
          </h2>

          <p className="filters__subtitle">
            הגדירו את גבולות החיפוש שלכם.
          </p>
        </div>

        <Button
          variant="ghost"
          onClick={handleReset}
        >
          איפוס הכל
        </Button>
      </header>

      <div className="filters__grid">
        <Input
          label="עיר"
          placeholder="למשל: חולון"
          value={form.city}
          onChange={city => setFields({ city })}
        />

        <Select
          label="סוג נכס"
          placeholder="בחרו סוג נכס"
          value={form.type}
          options={PROPERTY_TYPES}
          onChange={type => setFields({ type })}
        />

        <RoomsFilter
          placeholder="בחרו מספר חדרים"
          value={{
            rooms: form.rooms,
            separate: form.roomsSeparate,
          }}
          onChange={({ rooms, separate }) =>
            setFields({
              rooms,
              roomsSeparate: separate,
            })
          }
        />

        <Input
          label="מחיר מזערי (₪)"
          placeholder="ללא מינימום"
          inputMode="numeric"
          value={form.minPrice}
          onChange={minPrice => setFields({ minPrice })}
        />

        <Input
          label="מחיר מרבי (₪)"
          placeholder="ללא מקסימום"
          inputMode="numeric"
          value={form.maxPrice}
          onChange={maxPrice => setFields({ maxPrice })}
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
          onChange={wishes => setFields({ wishes })}
        />

        <p className="filters__hint">
          בדוגמה זו הטקסט אינו מפוענח ואינו משפיע על התוצאות.
        </p>
      </details>

      {error && (
        <p className="filters__error" role="alert">
          {error}
        </p>
      )}

      <div className="filters__actions">
        <Button
          type="submit"
          variant="primary"
          className="filters__submit"
        >
          הצגת תוצאות <span aria-hidden="true">←</span>
        </Button>
      </div>
    </form>
  );
}