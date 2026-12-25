import {
    ListingCard,
  } from '@/components/ListingCard/ListingCard';
  
  import {
    Button,
  } from '@/components/Button/Button';
  
  import type {
    TopRecommendationsProps,
  } from './TopRecommendations.types';
  
  import {
    SKELETON_ITEMS,
  } from './TopRecommendations.constants';
  
  import './TopRecommendations.scss';
  
  export function TopRecommendations({
    data,
    loading = false,
    error = false,
    onRetry,
  }: TopRecommendationsProps) {
    const recommendations = data?.recommendations ?? [];
  
    const isPersonalized = data?.status === 'success';
  
    const isFallback = data?.status === 'fallback';
  
    const ready = !loading && !error;
  
    return (
      <section
        className="top-recommendations"
        aria-labelledby="top-recommendations-title"
        aria-busy={loading}
      >
        <header className="top-recommendations__header">
          <span className="top-recommendations__step">
            02 / המלצות
          </span>
  
          <h2 id="top-recommendations-title">
            {isPersonalized
              ? 'המלצות AI מותאמות אישית'
              : 'נכסים מובילים'}
          </h2>
  
          <p className="top-recommendations__subtitle">
            {isPersonalized
              ? 'נכסים שנבחרו בהתאם להעדפות שלכם ולנתוני השוק ההיסטוריים.'
              : 'נכסים מובילים לפי דירוג הנתונים.'}
          </p>
        </header>
  
        {loading && (
          <>
            <p
              role="status"
              className="top-recommendations__status"
            >
              מנתחים את הנתונים ומכינים המלצות...
            </p>
  
            <div
              className="top-recommendations__grid"
              aria-hidden="true"
            >
              {SKELETON_ITEMS.map(index => (
                <div
                  key={index}
                  className="top-recommendations__skeleton"
                >
                  <div className="top-recommendations__skeleton-line top-recommendations__skeleton-line--short" />
  
                  <div className="top-recommendations__skeleton-line top-recommendations__skeleton-line--title" />
  
                  <div className="top-recommendations__skeleton-line" />
  
                  <div className="top-recommendations__skeleton-block" />
  
                  <div className="top-recommendations__skeleton-line" />
  
                  <div className="top-recommendations__skeleton-line top-recommendations__skeleton-line--medium" />
                </div>
              ))}
            </div>
          </>
        )}
  
        {!loading && error && (
          <div
            className="top-recommendations__message"
            role="alert"
          >
            <p>
              לא ניתן לטעון המלצות כרגע.
              אפשר להמשיך לצפות בתוצאות החיפוש.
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
  
        {ready && isFallback && (
          <div
            className="top-recommendations__message"
            role="status"
          >
            <p>
              {data?.notice ??
                'ניתוח AI אינו זמין כרגע. הנכסים מוצגים לפי דירוג הנתונים.'}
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
  
        {ready && recommendations.length === 0 && (
          <div className="top-recommendations__message">
            לא נמצאו נכסים מתאימים להמלצה.
          </div>
        )}
  
        {ready && recommendations.length > 0 && (
          <div className="top-recommendations__grid">
            {recommendations.map(listing => (
              <ListingCard
                key={listing.listingId}
                listing={listing}
                variant="recommended"
              />
            ))}
          </div>
        )}
      </section>
    );
  }