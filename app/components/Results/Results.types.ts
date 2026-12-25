import type {
    RankedListing,
  } from '@/types/listings-api.types';
  
  export interface ResultsProps {
    listings: readonly RankedListing[];
  
    total: number;
    page: number;
    pageSize: number;
  
    loading?: boolean;
    error?: boolean;
  
    onPageChange: (page: number) => void;
    onRetry?: () => void;
  }