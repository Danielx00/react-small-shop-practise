import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem, CartState } from '../../types/Cart/cart.types';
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
          price: newItem.price,
          image: newItem.image
        });
      } else {
        existingItem.quantity++;
        existingItem.totalPrice += newItem.price;
      }
    },
    toggleCart(state) {
      state.isOpen = !state.isOpen;
    },
    increaseItemQuantity(state, action: PayloadAction<CartItem>) {
      const clickedItem = action.payload;
      const itemIndex = state.items.findIndex(item => item.id === clickedItem.id);
      if (itemIndex !== -1) {
        state.items[itemIndex].quantity++;
        state.totalQuantity++;
        state.items[itemIndex].totalPrice += clickedItem.price;
      }
    },
    decreaseItemQuantity(state, action: PayloadAction<CartItem>) {
      const clickedItem = action.payload;
      const cartItem = state.items.find(item => item.id === clickedItem.id);
      if (cartItem) {
        if (cartItem.quantity > 1) {
          cartItem.quantity--;
          state.totalQuantity--;
          cartItem.totalPrice -= clickedItem.price;
        } else {
          state.items = state.items.filter(item => item.id !== clickedItem.id);
          state.totalQuantity--;
        }
      }
    },
  },
});

export const { addItemToCart, toggleCart, increaseItemQuantity, decreaseItemQuantity } =
  cartSlice.actions;
export default cartSlice.reducer;
