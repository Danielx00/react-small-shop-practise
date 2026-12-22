import type { Product } from '../Products/products.types';

export type CartItem = Pick<Product, 'id' | 'name' | 'price' | 'image'> & {
  quantity: number;
};

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}
