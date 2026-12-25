import type {
    ListingRecommendationsResponse,
  } from '@/types/listings-api.types';
  
  export interface TopRecommendationsProps {
    data?: ListingRecommendationsResponse;
  
    loading?: boolean;
    error?: boolean;
  
    onRetry?: () => void;
  }