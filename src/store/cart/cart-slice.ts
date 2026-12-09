import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartState } from '../../types/Cart/cart.types';
import type { Product } from '../../types/Products/products.types';

const initialState: CartState = {
  items: [],
  totalQuantity: 0,
  currency: 'USD',
  isOpen: false,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addItemToCart(state, action: PayloadAction<Product>) {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);
      state.totalQuantity++;

      if (!existingItem) {
        state.items.push({
          id: newItem.id,
          name: newItem.name,
          totalPrice: newItem.price,
          quantity: 1,
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice += newItem.price;
      }
    },
    toggleCart(state) {
      state.isOpen = !state.isOpen;
    },
  },
});

export const { addItemToCart, toggleCart } = cartSlice.actions;
export default cartSlice.reducer;
