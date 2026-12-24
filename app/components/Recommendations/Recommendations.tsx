'use client';

import { useRef, useState } from 'react';

import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { Filters } from '@/components/Filters/Filters';
import { Results } from '@/components/Results/Results';

import { DEFAULT_FILTERS } from '@/components/Filters/Filters.constants';
import type { FiltersForm } from '@/components/Filters/Filters.types';

import { getListings } from '@/services/listings.service';
import type { ListingsResponse } from '@/types/listings.types';

import './Recommendations.scss';

type SearchStatus = 'idle' | 'loading' | 'success' | 'error';

export default function Recommendations() {
  const [response, setResponse] = useState<ListingsResponse | null>(null);
  const [activeFilters, setActiveFilters] = useState<FiltersForm>(DEFAULT_FILTERS);
  const [status, setStatus] = useState<SearchStatus>('idle');

  const requestId = useRef(0);

  const search = async (filters: FiltersForm, page = 1) => {
    const currentRequestId = ++requestId.current;

    setStatus('loading');

    try {
      const result = await getListings(filters, page);

      if (currentRequestId !== requestId.current) return;

      setActiveFilters(filters);
      setResponse(result);
      setStatus('success');
    } catch {
      if (currentRequestId !== requestId.current) return;

      setStatus('error');
    }
  };

  const changePage = (page: number) => {
    search(activeFilters, page);
  };

  return (
    <div className="recommendations">
      <Header />

      <main className="recommendations__content">
        <div className="recommendations__eyebrow">
          כלים למשקיעים / חיפוש נכסים
        </div>

        <h1>מוצאים כיוון להשקעה</h1>

        <p>מסננים ובוחנים אפשרויות לפי מה שחשוב לכם.</p>

        <aside className="recommendations__notice">
          <strong>נתוני הדגמה בלבד</strong> · המודעות וההמלצות
          הן דוגמאות סינתטיות לבדיקת הממשק. הן אינן נכסים
          זמינים או עסקאות אמיתיות.
        </aside>

        <Filters onSearch={search} />

        <Results
          response={response}
          city={activeFilters.city}
          loading={status === 'loading'}
          error={status === 'error'}
          onPageChange={changePage}
        />
      </main>

      <Footer />
    </div>
  );
}