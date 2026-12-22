import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, CartState } from '../../types/Cart/cart.types';
import type { Product } from '../../types/Products/products.types';
import type { RootState } from '../index';
import { fromCents, toCents } from '../../utils/money';

export const createInitialCartState = (items: CartItem[] = []): CartState => ({
  items,
  isOpen: false,
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: createInitialCartState(),
  reducers: {
    addItemToCart(state, action: PayloadAction<Product>) {
      const { id, name, price, image } = action.payload;
      const existingItem = state.items.find(item => item.id === id);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({ id, name, price, image, quantity: 1 });
      }
    },
    increaseItemQuantity(state, action: PayloadAction<number>) {
      const cartItem = state.items.find(item => item.id === action.payload);
      if (cartItem) cartItem.quantity++;
    },
    decreaseItemQuantity(state, action: PayloadAction<number>) {
      const cartItem = state.items.find(item => item.id === action.payload);
      if (!cartItem) return;

      if (cartItem.quantity > 1) {
        cartItem.quantity--;
      } else {
        state.items = state.items.filter(item => item.id !== action.payload);
      }
    },
    clearCart(state) {
      state.items = [];
    },
    openCart(state) {
      state.isOpen = true;
    },
    closeCart(state) {
      state.isOpen = false;
    },
  },
});

export const {
  addItemToCart,
  increaseItemQuantity,
  decreaseItemQuantity,
  clearCart,
  openCart,
  closeCart,
} = cartSlice.actions;

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectIsCartOpen = (state: RootState) => state.cart.isOpen;

export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((count, item) => count + item.quantity, 0);

export const selectCartTotal = (state: RootState) =>
  fromCents(state.cart.items.reduce((sum, item) => sum + toCents(item.price) * item.quantity, 0));

export default cartSlice.reducer;
