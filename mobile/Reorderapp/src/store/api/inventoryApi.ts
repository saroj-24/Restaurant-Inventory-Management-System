import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import BASE_URL from '../../config/api';
import { InventoryItem, InventoryResponse, ReorderPlanResponse } from '@/types';

export const inventoryApi = createApi({
  reducerPath: 'inventoryApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ['Inventory'],
  endpoints: builder => ({
    getInventory: builder.query<InventoryResponse, void>({
      query: () => '/inventory',
      providesTags: ['Inventory'],
    }),
    getReorderPlan: builder.query<ReorderPlanResponse, void>({
      query: () => '/inventory/reorder-plan',
      providesTags: ['Inventory'],
    }),
    addToOrder: builder.mutation<
      InventoryItem,
      { id: string; quantity: number }
    >({
      query: ({ id, quantity }) => ({
        url: `/inventory/${id}/order`,
        method: 'PATCH',
        body: { quantity },
      }),
      invalidatesTags: ['Inventory'],
    }),
  }),
});

export const {
  useGetInventoryQuery,
  useLazyGetReorderPlanQuery,
  useAddToOrderMutation,
} = inventoryApi;
