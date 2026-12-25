'use client';

import { useId, useState } from 'react';

import type {
  RankedListing,
  ScoreBasis,
} from '@/types/listings-api.types';

import {
  getComparisonScope,
  getComparisonTitle,
  getComparisonToleranceLabel,
  getComparisonUnavailableLabel,
  getComparisonLimitations,
} from '@/helpers/market-comparison';

import './Score.scss';

interface ScoreProps {
  listing: RankedListing;
}

const SCORE_LABELS: Record<ScoreBasis, string> = {
  combined: 'ציון משוקלל',
  price: 'ציון לפי מחיר',
  neighborhood: 'ציון לפי השכונה',
  city: 'ציון לפי העיר',
  unavailable: 'אין מספיק נתונים לחישוב ציון',
};

const PRICE_FORMATTER = new Intl.NumberFormat(
  'he-IL',
  {
    style: 'currency',
    currency: 'ILS',
    maximumFractionDigits: 0,
  },
);

function normalizeScore(
  value: number | null,
): number | null {
  if (value === null || !Number.isFinite(value)) {
    return null;
  }

  return Math.round(
    Math.min(100, Math.max(0, value)),
  );
}

function getScoreLevel(value: number | null) {
  if (value === null) return 'unavailable';
  if (value >= 75) return 'high';
  if (value >= 50) return 'medium';

  return 'low';
}

function getScoreLabel(value: number | null) {
  if (value === null) return 'אין מספיק נתונים';
  if (value >= 75) return 'ציון גבוה';
  if (value >= 50) return 'ציון בינוני';

  return 'ציון נמוך';
}

interface ScoreMetricProps {
  label: string;
  value: number | null;
}

function ScoreMetric({
  label,
  value,
}: ScoreMetricProps) {
  const normalized = normalizeScore(value);

  if (normalized === null) return null;

  return (
    <div className="score__metric">
      <div className="score__metric-heading">
        <span>{label}</span>

        <strong dir="ltr">
          {normalized}/100
        </strong>
      </div>

      <div
        className="score__track"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={normalized}
      >
        <div
          className={[
            'score__fill',
            `score__fill--${getScoreLevel(normalized)}`,
          ].join(' ')}
          style={{ width: `${normalized}%` }}
        />
      </div>
    </div>
  );
}

export function Score({ listing }: ScoreProps) {
  const tooltipId = useId();

  const [opened, setOpened] = useState(false);

  const {
    score,
    scoreBasis,
    priceScore,
    comparisonScore,
    priceNis,
    sizeSqm,
    comparison,
  } = listing;

  const value = normalizeScore(score);

  const level = getScoreLevel(value);

  const label = value === null
    ? SCORE_LABELS.unavailable
    : SCORE_LABELS[scoreBasis];

  const scope = getComparisonScope(comparison);

  const comparisonTitle =
    getComparisonTitle(comparison);

  const tolerance =
    getComparisonToleranceLabel(comparison);

  const limitations =
    getComparisonLimitations(comparison);

  const hasComparison =
    comparison.level !== 'unavailable';

  const pricePerSqm =
    sizeSqm !== null && sizeSqm > 0
      ? priceNis / sizeSqm
      : null;

  const median = hasComparison
    ? comparison.medianPricePerSqmNis
    : null;

  const deviation =
    pricePerSqm !== null &&
    median !== null &&
    median > 0
      ? ((pricePerSqm - median) / median) * 100
      : null;

  const hasMetrics =
    normalizeScore(priceScore) !== null ||
    normalizeScore(comparisonScore) !== null;

  const deviationClass =
    deviation === null || deviation === 0
      ? 'neutral'
      : deviation < 0
        ? 'positive'
        : 'negative';

  return (
    <div
      className={[
        'score',
        `score--${level}`,
        opened && 'score--opened',
      ].filter(Boolean).join(' ')}
      onMouseLeave={() => setOpened(false)}
      onBlur={() => setOpened(false)}
    >
      <button
        type="button"
        className="score__badge"
        aria-label={
          value === null
            ? label
            : `${label}: ${value} / 100`
        }
        aria-describedby={tooltipId}
        onClick={() => {
          setOpened(previous => !previous);
        }}
        onKeyDown={event => {
          if (event.key === 'Escape') {
            setOpened(false);
            event.currentTarget.blur();
          }
        }}
      >
        {value ?? '—'}
      </button>

      <div
        id={tooltipId}
        className="score__tooltip"
        role="tooltip"
      >
        <header className="score__tooltip-header">
          <div className="score__tooltip-heading">
            <strong className="score__tooltip-title">
              {label}
            </strong>

            {value !== null && (
              <span className="score__tooltip-level">
                {getScoreLabel(value)}
              </span>
            )}
          </div>

          {value !== null && (
            <div
              className="score__tooltip-value"
              dir="ltr"
            >
              <strong>{value}</strong>
              <span>/ 100</span>
            </div>
          )}
        </header>

        {hasMetrics && (
          <section className="score__metrics">
            <ScoreMetric
              label="ציון לפי מחיר"
              value={priceScore}
            />

            <ScoreMetric
              label={comparisonTitle}
              value={comparisonScore}
            />
          </section>
        )}

        {pricePerSqm !== null && (
          <section className="score__statistics">
            <div className="score__statistic">
              <span>מחיר למ״ר</span>

              <strong dir="ltr">
                {PRICE_FORMATTER.format(pricePerSqm)}
              </strong>
            </div>

            {median !== null && (
              <div className="score__statistic">
                <span>חציון {scope}</span>

                <strong dir="ltr">
                  {PRICE_FORMATTER.format(median)}
                </strong>
              </div>
            )}

            {deviation !== null && (
              <div className="score__statistic">
                <span>פער מהחציון {scope}</span>

                <strong
                  dir="ltr"
                  className={[
                    'score__deviation',
                    `score__deviation--${deviationClass}`,
                  ].join(' ')}
                >
                  {deviation > 0 ? '+' : ''}
                  {deviation.toFixed(1)}%
                </strong>
              </div>
            )}
          </section>
        )}

        <footer className="score__tooltip-footer">
          {hasComparison ? (
            <>
              <p>
                ההשוואה מבוססת על{' '}
                {comparison.groupSize}{' '}
                עסקאות היסטוריות {scope}.
              </p>

              {tolerance && (
                <p>{tolerance}</p>
              )}

              {limitations.map(limitation => (
                <p key={limitation}>
                  {limitation}
                </p>
              ))}
            </>
          ) : (
            <p>
              {getComparisonUnavailableLabel(comparison)}
            </p>
          )}

          <p>
            הציון אינו תחזית לתשואה עתידית.
          </p>
        </footer>
      </div>
    </div>
  );
}