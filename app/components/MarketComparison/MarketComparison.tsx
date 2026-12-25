import type {
    RankedListing,
  } from '@/types/listings-api.types';
  
  import {
    getComparisonScope,
    getComparisonTitle,
    getComparisonUnavailableLabel,
    getComparisonToleranceLabel,
    getComparisonLimitations,
  } from '@/helpers/market-comparison';
  
  import './MarketComparison.scss';
  
  interface MarketComparisonProps {
    listing: RankedListing;
  }
  
  const currencyFormatter = new Intl.NumberFormat(
    'he-IL',
    {
      style: 'currency',
      currency: 'ILS',
      maximumFractionDigits: 0,
    },
  );
  
  const dateFormatter = new Intl.DateTimeFormat(
    'he-IL',
    {
      month: '2-digit',
      year: 'numeric',
      timeZone: 'UTC',
    },
  );
  
  export function MarketComparison({
    listing,
  }: MarketComparisonProps) {
    const {
      comparison,
      priceNis,
      sizeSqm,
    } = listing;
  
    const {
      level,
      medianPricePerSqmNis,
      groupSize,
      fromDate,
      toDate,
    } = comparison;
  
    const title = getComparisonTitle(comparison);
  
    if (
      level === 'unavailable' ||
      sizeSqm === null ||
      sizeSqm <= 0 ||
      medianPricePerSqmNis === null ||
      medianPricePerSqmNis <= 0
    ) {
      return (
        <section className="market-comparison">
          <h4 className="market-comparison__title">
            {title}
          </h4>
  
          <p className="market-comparison__muted">
            {getComparisonUnavailableLabel(comparison)}
          </p>
        </section>
      );
    }
  
    const scope = getComparisonScope(comparison);
  
    const tolerance =
      getComparisonToleranceLabel(comparison);
  
    const limitations =
      getComparisonLimitations(comparison);
  
    const pricePerSqm = priceNis / sizeSqm;
  
    const deviation =
      (pricePerSqm / medianPricePerSqmNis - 1) * 100;
  
    const maxPrice = Math.max(
      pricePerSqm,
      medianPricePerSqmNis,
    );
  
    const listingWidth =
      pricePerSqm / maxPrice * 100;
  
    const medianWidth =
      medianPricePerSqmNis / maxPrice * 100;
  
    const deviationClass =
      deviation < 0
        ? 'below'
        : deviation > 0
          ? 'above'
          : 'neutral';
  
    return (
      <section className="market-comparison">
        <h4 className="market-comparison__title">
          {title}
        </h4>
  
        <div className="market-comparison__metrics">
          <div className="market-comparison__metric">
            <span>מחיר למ״ר בנכס</span>
  
            <strong>
              {currencyFormatter.format(pricePerSqm)}
            </strong>
          </div>
  
          <div className="market-comparison__metric">
            <span>חציון מחיר למ״ר {scope}</span>
  
            <strong>
              {currencyFormatter.format(
                medianPricePerSqmNis,
              )}
            </strong>
          </div>
        </div>
  
        <div className="market-comparison__chart">
          <div className="market-comparison__row">
            <span>מחיר הנכס למ״ר</span>
  
            <bdi
              className={
                `market-comparison__deviation ` +
                `market-comparison__deviation--${deviationClass}`
              }
            >
              {deviation > 0 ? '+' : ''}
              {deviation.toFixed(1)}%
            </bdi>
          </div>
  
          <div className="market-comparison__track">
            <div
              className="market-comparison__bar"
              style={{ width: `${listingWidth}%` }}
            />
          </div>
  
          <div className="market-comparison__row">
            <span>חציון {scope}</span>
          </div>
  
          <div className="market-comparison__track">
            <div
              className="
                market-comparison__bar
                market-comparison__bar--median
              "
              style={{ width: `${medianWidth}%` }}
            />
          </div>
        </div>
  
        <div className="market-comparison__footer">
          <span>
            מבוסס על {groupSize} עסקאות היסטוריות
          </span>
  
          {fromDate && toDate && (
            <bdi>
              {dateFormatter.format(new Date(fromDate))}
              {' – '}
              {dateFormatter.format(new Date(toDate))}
            </bdi>
          )}
        </div>
  
        {tolerance && (
          <p className="market-comparison__muted">
            {tolerance}
          </p>
        )}
  
        {limitations.map(limitation => (
          <p
            key={limitation}
            className="market-comparison__muted"
          >
            {limitation}
          </p>
        ))}
      </section>
    );
  }