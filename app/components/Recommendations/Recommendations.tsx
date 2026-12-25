'use client';

import { useState } from 'react';

import { Header } from '@/components/Header/Header';
import { Footer } from '@/components/Footer/Footer';
import { Filters } from '@/components/Filters/Filters';
import { Results } from '@/components/Results/Results';

import {
  TopRecommendations,
} from '@/components/TopRecommendations/TopRecommendations';

import {
  DEFAULT_FILTERS,
} from '@/components/Filters/Filters.constants';

import type {
  FiltersForm,
} from '@/components/Filters/Filters.types';

import {
  useGetListingsQuery,
  useGetRecommendationsQuery,
} from '@/services/listings.api';

import {
  toListingResultsRequest,
  toListingRecommendationsRequest,
} from '@/helpers/search-filters';

import { API_CONFIG } from '@/config/api.config';

import './Recommendations.scss';

export default function Recommendations() {
  const [activeFilters, setActiveFilters] =
    useState<FiltersForm>(DEFAULT_FILTERS);

  const [page, setPage] = useState(1);

  const {
    currentData: listings,
    isFetching: listingsLoading,
    isError: listingsError,
    refetch: refetchListings,
  } = useGetListingsQuery(
    toListingResultsRequest(activeFilters, page),
  );

  const {
    currentData: recommendations,
    isFetching: recommendationsLoading,
    isError: recommendationsError,
    refetch: refetchRecommendations,
  } = useGetRecommendationsQuery(
    toListingRecommendationsRequest(activeFilters),
  );

  const search = (filters: FiltersForm) => {
    setActiveFilters(filters);
    setPage(1);
  };

  return (
    <div className="recommendations">
      <Header />

      <main className="recommendations__content">
        <div className="recommendations__eyebrow">
          כלים למשקיעים / חיפוש נכסים
        </div>

        <h1>מוצאים כיוון להשקעה</h1>

        <p>
          מסננים ובוחנים אפשרויות לפי מה שחשוב לכם.
        </p>

        <aside className="recommendations__notice">
          <strong>נתוני הדגמה בלבד</strong>
          {' · '}
          המודעות הן דוגמאות סינתטיות.
          הן אינן נכסים זמינים לרכישה.
          הנתונים אינם מהווים ייעוץ השקעות.
        </aside>

        <Filters onSearch={search} />

        <TopRecommendations
          data={recommendations}
          loading={recommendationsLoading}
          error={recommendationsError}
          onRetry={() => {
            void refetchRecommendations();
          }}
        />

        <Results
          listings={listings?.listings ?? []}
          total={listings?.matchingCount ?? 0}
          page={listings?.page ?? page}
          pageSize={
            listings?.pageSize ?? API_CONFIG.pageSize
          }
          loading={listingsLoading}
          error={listingsError}
          onPageChange={setPage}
          onRetry={() => {
            void refetchListings();
          }}
        />
      </main>

      <Footer />
    </div>
  );
}