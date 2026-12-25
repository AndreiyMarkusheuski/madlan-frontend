export type Recommendation = {
    rank: number;
    reason: string;
  };
  
  export type Listing = {
    id: string;
    city: string;
    type: string;
    priceNis: number;
    rooms: number;
    areaSqm: number;
    recommendation: Recommendation | null;
  };
  
  export type ListingsResponse = {
    page: number;
    pageSize: number;
    total: number;
    items: Listing[];
    recommendationsAvailable: boolean;
  };