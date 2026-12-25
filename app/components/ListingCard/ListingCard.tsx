import { Score } from '@/components/Score/Score';

import {
  MarketComparison,
} from '@/components/MarketComparison/MarketComparison';

import type {
  ListingCardProps,
} from './ListingCard.types';

import {
  PROPERTY_FEATURES,
} from './ListingCard.constants';

import {
  formatPrice,
  formatNumber,
  formatFloor,
} from './ListingCard.utils';

import './ListingCard.scss';

export function ListingCard(props: ListingCardProps) {
  const { listing } = props;

  const recommendation =
    props.variant === 'recommended'
      ? props.listing
      : null;

  const {
    city,
    neighborhood,
    propertyType,
    rooms,
    sizeSqm,
    priceNis,
    floor,
    yearBuilt,
    description,
  } = listing;

  const pricePerSqm =
    sizeSqm !== null && sizeSqm > 0
      ? priceNis / sizeSqm
      : null;

  const features = PROPERTY_FEATURES.filter(
    feature => listing[feature.key] === true,
  );

  return (
    <article
      className={[
        'listing-card',
        recommendation && 'listing-card--recommended',
      ].filter(Boolean).join(' ')}
    >
      <header className="listing-card__header">
        <div className="listing-card__identity">
          <div className="listing-card__badges">
            {recommendation && (
              <span className="listing-card__rank">
                #{recommendation.rank}
              </span>
            )}

            <span className="listing-card__badge">
              מודעת הדגמה
            </span>
          </div>

          <h3 className="listing-card__title">
            {propertyType}
          </h3>

          <p className="listing-card__location">
            {[city, neighborhood]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>

        <div className="listing-card__valuation">
          <div className="listing-card__pricing">
            <strong className="listing-card__price">
              {formatPrice(priceNis)}
            </strong>

            {pricePerSqm !== null && (
              <span className="listing-card__price-per-sqm">
                {formatPrice(Math.round(pricePerSqm))}
                {' למ״ר'}
              </span>
            )}
          </div>

          <Score listing={listing} />
        </div>
      </header>

      <dl className="listing-card__facts">
        <div className="listing-card__fact">
          <dt>חדרים</dt>
          <dd>{formatNumber(rooms)}</dd>
        </div>

        <div className="listing-card__fact">
          <dt>שטח</dt>
          <dd>
            {sizeSqm !== null
              ? `${formatNumber(sizeSqm)} מ״ר`
              : 'לא ידוע'}
          </dd>
        </div>

        <div className="listing-card__fact">
          <dt>קומה</dt>
          <dd>{formatFloor(floor)}</dd>
        </div>

        <div className="listing-card__fact">
          <dt>שנת בנייה</dt>
          <dd>{yearBuilt ?? 'לא ידוע'}</dd>
        </div>
      </dl>

      {features.length > 0 && (
        <div className="listing-card__features">
          {features.map(feature => (
            <span
              key={feature.key}
              className="listing-card__feature"
            >
              {feature.label}
            </span>
          ))}
        </div>
      )}

      {recommendation && (
        <section className="listing-card__recommendation">
          <h4>למה הנכס מומלץ?</h4>

          <p>{recommendation.reason}</p>
        </section>
      )}

      <footer className="listing-card__footer">
        <details className="listing-card__details">
          <summary className="listing-card__summary">
            השוואה לעסקאות
          </summary>

          <div className="listing-card__details-content">
            <MarketComparison listing={listing} />
          </div>
        </details>

        {description && (
          <details className="listing-card__details">
            <summary className="listing-card__summary">
              פרטי הנכס
            </summary>

            <div className="listing-card__details-content">
              <p className="listing-card__description">
                {description}
              </p>
            </div>
          </details>
        )}
      </footer>
    </article>
  );
}