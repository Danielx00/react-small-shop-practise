import type { Category } from '../Category/category.types';


export interface Product {
  id: number;
  image: string;
  name: string;
  price: number;
  category: Category;
}
