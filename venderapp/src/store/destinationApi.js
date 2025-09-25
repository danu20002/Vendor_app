import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// baseUrl points to the same origin; Vite dev server will proxy /api to the mock
export const destinationApi = createApi({
  reducerPath: 'destinationApi',
  baseQuery: fetchBaseQuery({ baseUrl: '/' }),
  endpoints: (builder) => ({
    ping: builder.query({
      query: () => 'api/ping',
    }),
    echo: builder.mutation({
      query: (body) => ({ url: 'api/echo', method: 'POST', body }),
    }),
  }),
})

export const { usePingQuery, useEchoMutation } = destinationApi
