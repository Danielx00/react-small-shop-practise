import type { Product } from '../../types/Products/products.types';

export type CartItem = Pick<Product, 'id' | 'name' | 'price' | 'image'> & {
  totalPrice: number;
  quantity: number;
};

export interface CartState {
  items: CartItem[];
  totalQuantity: number;
  currency: 'USD' | 'EUR';
  isOpen: boolean;
}
