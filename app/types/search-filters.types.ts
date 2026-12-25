export interface SearchFilters {
    city?: string;
    neighborhood?: string;
  
    propertyTypes?: string[];
  
    rooms?: number[];
    roomsAtLeast?: number;
  
    minPriceNis?: number;
    maxPriceNis?: number;
  
    minSizeSqm?: number;
    maxSizeSqm?: number;
  
    minFloor?: number;
    maxFloor?: number;
    minYearBuilt?: number;
  
    hasElevator?: boolean;
    hasParking?: boolean;
    hasBalcony?: boolean;
    hasSafeRoom?: boolean;
  }
  
  export interface ListingResultsRequest extends SearchFilters {
    page: number;
    pageSize: number;
  }
  
  export interface ListingRecommendationsRequest extends SearchFilters {
    strategy?: string;
  }