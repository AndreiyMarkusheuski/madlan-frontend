export type ScoreBasis =
  | 'combined'
  | 'price'
  | 'neighborhood'
  | 'city'
  | 'unavailable';

export type ComparisonLevel =
  | 'neighborhood'
  | 'city'
  | 'unavailable';

export type ComparisonRoomsTolerance = 0.5 | 1;

export type ComparisonUnavailableReason =
  | 'missing_listing_data'
  | 'insufficient_deals';

export interface MarketComparison {
  level: ComparisonLevel;
  roomsTolerance: ComparisonRoomsTolerance | null;
  groupSize: number;
  medianPricePerSqmNis: number | null;
  fromDate: string | null;
  toDate: string | null;
  comparableDealIds: string[];
  unavailableReason: ComparisonUnavailableReason | null;
}

export interface RankedListing {
  listingId: string;
  sourceDealId: string;

  city: string;
  neighborhood: string | null;
  propertyType: string;

  rooms: number;
  sizeSqm: number | null;
  priceNis: number;

  description: string;

  floor?: number | null;
  yearBuilt?: number | null;

  hasElevator?: boolean | null;
  hasParking?: boolean | null;
  hasBalcony?: boolean | null;
  hasSafeRoom?: boolean | null;

  priceScore: number | null;
  comparisonScore: number | null;

  score: number | null;
  scoreBasis: ScoreBasis;

  comparison: MarketComparison;
}

export interface RecommendedListing extends RankedListing {
  rank: number;
  reason: string;
}

export type RecommendationStatus =
  | 'default'
  | 'success'
  | 'fallback'
  | 'skipped';

export interface ListingResultsResponse {
  dataType: 'mock_historical';
  searchId: string;
  matchingCount: number;
  page: number;
  pageSize: number;
  listings: RankedListing[];
}

export interface ListingRecommendationsResponse {
  dataType: 'mock_historical';
  searchId: string;
  matchingCount: number;
  status: RecommendationStatus;
  recommendations: RecommendedListing[];
  wishesApplied: boolean;
  notice: string | null;
}