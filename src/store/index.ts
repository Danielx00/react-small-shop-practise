import { configureStore } from '@reduxjs/toolkit';
import cartReducer, { createInitialCartState } from './cart/cart-slice';
import { loadCartItems, saveCartItems } from './cart/cart-storage';

export const store = configureStore({
  reducer: { cart: cartReducer },
  preloadedState: { cart: createInitialCartState(loadCartItems()) },
});

// Persist only the cart items (not UI state like `isOpen`), and only when they change.
let lastSavedItems = store.getState().cart.items;
store.subscribe(() => {
  const { items } = store.getState().cart;
  if (items !== lastSavedItems) {
    lastSavedItems = items;
    saveCartItems(items);
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
