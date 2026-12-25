import {
  ListingCard,
} from '@/components/ListingCard/ListingCard';

import {
  Button,
} from '@/components/Button/Button';

import type {
  ResultsProps,
} from './Results.types';

import {
  SKELETON_ITEMS,
} from './Results.constants';

import './Results.scss';

export function Results({
  listings,
  total,
  page,
  pageSize,
  loading = false,
  error = false,
  onPageChange,
  onRetry,
}: ResultsProps) {
  const pages = Math.ceil(total / pageSize);

  const ready = !loading && !error;

  const hasResults = listings.length > 0;

  return (
    <section
      className="results"
      aria-labelledby="results-title"
      aria-busy={loading}
    >
      <header className="results__header">
        <span className="results__step">
          03 / תוצאות
        </span>

        <h2 id="results-title">
          תוצאות החיפוש
        </h2>

        {ready && (
          <p
            className="results__count"
            aria-live="polite"
          >
            נמצאו {total.toLocaleString('he-IL')} נכסים
          </p>
        )}
      </header>

      {loading && (
        <>
          <p
            role="status"
            className="results__status"
          >
            טוען תוצאות...
          </p>

          <div
            className="results__grid"
            aria-hidden="true"
          >
            {SKELETON_ITEMS.map(index => (
              <div
                key={index}
                className="results__skeleton"
              >
                <div className="results__skeleton-header">
                  <div className="results__skeleton-line results__skeleton-line--title" />

                  <div className="results__skeleton-line results__skeleton-line--price" />
                </div>

                <div className="results__skeleton-line results__skeleton-line--short" />

                <div className="results__skeleton-block" />

                <div className="results__skeleton-line" />
              </div>
            ))}
          </div>
        </>
      )}

      {!loading && error && (
        <div
          className="results__message"
          role="alert"
        >
          <p>
            לא ניתן לטעון תוצאות כרגע.
            אנא נסו שוב.
          </p>

          {onRetry && (
            <Button
              variant="secondary"
              onClick={onRetry}
            >
              נסו שוב
            </Button>
          )}
        </div>
      )}

      {ready && !hasResults && (
        <div className="results__message">
          <strong>לא נמצאו נכסים מתאימים</strong>

          <p>
            אפשר לשנות את הסינון ולחפש שוב.
          </p>
        </div>
      )}

      {ready && hasResults && (
        <div className="results__grid">
          {listings.map(listing => (
            <ListingCard
              key={listing.listingId}
              listing={listing}
            />
          ))}
        </div>
      )}

      {ready && pages > 1 && (
        <nav
          className="results__pagination"
          aria-label="עמודי תוצאות"
        >
          <Button
            variant="secondary"
            disabled={page <= 1}
            onClick={() => onPageChange(page - 1)}
          >
            הקודם
          </Button>

          <span
            className="results__page"
            aria-live="polite"
          >
            עמוד {page} מתוך {pages}
          </span>

          <Button
            variant="secondary"
            disabled={page >= pages}
            onClick={() => onPageChange(page + 1)}
          >
            הבא
          </Button>
        </nav>
      )}
    </section>
  );
}