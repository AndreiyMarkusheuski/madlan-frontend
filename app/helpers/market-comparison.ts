import type {
    MarketComparison,
    ComparisonLevel,
    ComparisonUnavailableReason,
  } from '@/types/listings-api.types';
  
  export const COMPARISON_UNAVAILABLE_LABELS: Record<
    ComparisonUnavailableReason,
    string
  > = {
    missing_listing_data: 'חסרים נתונים על הנכס',
    insufficient_deals: 'אין מספיק עסקאות להשוואה',
  };
  
  const SCOPE_LABELS: Record<
    ComparisonLevel,
    string
  > = {
    neighborhood: 'בשכונה',
    city: 'בעיר',
    unavailable: '',
  };
  
  export function getComparisonScope(
    comparison: MarketComparison,
  ): string {
    return SCOPE_LABELS[comparison.level];
  }
  
  export function getComparisonTitle(
    comparison: MarketComparison,
  ): string {
    const scope = getComparisonScope(comparison);
  
    return scope
      ? `השוואה לעסקאות ${scope}`
      : 'השוואה לעסקאות היסטוריות';
  }
  
  export function getComparisonUnavailableLabel(
    comparison: MarketComparison,
  ): string {
    return comparison.unavailableReason
      ? COMPARISON_UNAVAILABLE_LABELS[
          comparison.unavailableReason
        ]
      : 'אין מספיק נתונים להשוואה';
  }
  
  export function getComparisonToleranceLabel(
    comparison: MarketComparison,
  ): string | null {
    if (comparison.roomsTolerance === null) {
      return null;
    }
  
    return `טווח השוואה: ±${comparison.roomsTolerance} חדרים`;
  }
  
  export function getComparisonLimitations(
    comparison: MarketComparison,
  ): string[] {
    const limitations: string[] = [];
  
    if (comparison.level === 'city') {
      limitations.push(
        'ההשוואה מבוססת על נתוני העיר ולא על השכונה.',
      );
    }
  
    if (comparison.roomsTolerance === 1) {
      limitations.push(
        'ההשוואה כוללת נכסים עם הבדל של עד חדר אחד.',
      );
    }
  
    return limitations;
  }