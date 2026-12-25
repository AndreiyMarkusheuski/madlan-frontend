import type {
    RankedListing,
    RecommendedListing,
  } from '@/types/listings-api.types';
  
  export type ListingCardProps =
    | {
        listing: RankedListing;
        variant?: 'default';
      }
    | {
        listing: RecommendedListing;
        variant: 'recommended';
      };