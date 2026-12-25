import {
    createApi,
    fetchBaseQuery,
  } from '@reduxjs/toolkit/query/react';
  
  import { API_CONFIG } from '@/config/api.config';
  
  export const api = createApi({
    reducerPath: 'api',
  
    baseQuery: fetchBaseQuery({
      baseUrl: API_CONFIG.baseUrl,
    }),
  
    keepUnusedDataFor:
      API_CONFIG.cacheLifetimeSeconds,
  
    refetchOnFocus: false,
  
    refetchOnReconnect: true,
  
    refetchOnMountOrArgChange: false,
  
    endpoints: () => ({}),
  });