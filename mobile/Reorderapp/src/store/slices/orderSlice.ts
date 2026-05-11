import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { InventoryItem } from '@/types';


export interface OrderItem {
  item: InventoryItem;
  quantity: number;
}

interface OrderState {
  orders: OrderItem[];
}

const initialState: OrderState = {
  orders: [],
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addToOrder(
      state,
      action: PayloadAction<{ item: InventoryItem; quantity: number }>,
    ) {
      const existing = state.orders.find(
        o => o.item._id === action.payload.item._id,
      );
      if (existing) {
        existing.quantity = action.payload.quantity;
      } else {
        state.orders.push(action.payload);
      }
    },
    removeFromOrder(state, action: PayloadAction<string>) {
      state.orders = state.orders.filter(o => o.item._id !== action.payload);
    },
    clearOrders(state) {
      state.orders = [];
    },
  },
});

export const { addToOrder, removeFromOrder, clearOrders } = orderSlice.actions;
export default orderSlice.reducer;
