import { api } from './api';

import { API_CONFIG } from '@/config/api.config';

import type {
  ListingResultsRequest,
  ListingRecommendationsRequest,
} from '@/types/search-filters.types';

import type {
  ListingResultsResponse,
  ListingRecommendationsResponse,
} from '@/types/listings-api.types';

export const listingsApi = api.injectEndpoints({
  endpoints: builder => ({
    getListings: builder.query<
      ListingResultsResponse,
      ListingResultsRequest
    >({
      query: body => ({
        url: '/listings/results',
        method: 'POST',
        body,
        timeout: API_CONFIG.resultsTimeoutMs,
      }),
    }),

    getRecommendations: builder.query<
      ListingRecommendationsResponse,
      ListingRecommendationsRequest
    >({
      query: body => ({
        url: '/listings/recommendations',
        method: 'POST',
        body,
        timeout: API_CONFIG.recommendationsTimeoutMs,
      }),
    }),
  }),
});

export const {
  useGetListingsQuery,
  useGetRecommendationsQuery,
} = listingsApi;