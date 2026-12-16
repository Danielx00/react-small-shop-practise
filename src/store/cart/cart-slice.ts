import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartState } from '../../types/Cart/cart.types';
import type { Product } from '../../types/Products/products.types';
import type { RootState } from '../index';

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
          price: newItem.price,
          image: newItem.image,
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice += newItem.price;
      }
    },
    toggleCart(state) {
      state.isOpen = !state.isOpen;
    },
    increaseItemQuantity(state, action: PayloadAction<number>) {
      const cartItem = state.items.find(item => item.id === action.payload);
      if (cartItem) {
        cartItem.quantity++;
        state.totalQuantity++;
        cartItem.totalPrice += cartItem.price;
      }
    },
    decreaseItemQuantity(state, action: PayloadAction<number>) {
      const cartItem = state.items.find(item => item.id === action.payload);
      if (cartItem) {
        state.totalQuantity--;
        if (cartItem.quantity > 1) {
          cartItem.quantity--;
          cartItem.totalPrice -= cartItem.price;
        } else {
          state.items = state.items.filter(item => item.id !== action.payload);
        }
      }
    },
  },
});

export const { addItemToCart, toggleCart, increaseItemQuantity, decreaseItemQuantity } =
  cartSlice.actions;

export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.totalPrice, 0);

export default cartSlice.reducer;
