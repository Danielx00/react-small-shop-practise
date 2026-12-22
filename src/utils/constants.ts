import type { Category } from '../types/Category/category.types';
import { PAYMENT_METHOD, SHIPPING_METHOD } from '../types/Checkout/checkout.types';
import type { Product } from '../types/Products/products.types';

const MENS: Category = { id: 'mens-clothing', text: "Men's clothing" };
const WOMENS: Category = { id: 'womens-clothing', text: "Women's clothing" };
const JEWELRY: Category = { id: 'jewelry', text: 'Jewelry' };
const ELECTRONICS: Category = { id: 'electronics', text: 'Electronics' };

const IMG = 'https://fakestoreapi.com/img';

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Fjallraven Foldsack No. 1 Backpack',
    price: 109.95,
    category: MENS,
    image: `${IMG}/81fPKd-2AYL._AC_SL1500_t.png`,
  },
  {
    id: 2,
    name: 'Mens Casual Premium Slim Fit T-Shirt',
    price: 22.3,
    category: MENS,
    image: `${IMG}/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_t.png`,
  },
  {
    id: 3,
    name: 'Mens Cotton Jacket',
    price: 55.99,
    category: MENS,
    image: `${IMG}/71li-ujtlUL._AC_UX679_t.png`,
  },
  {
    id: 4,
    name: 'Mens Casual Slim Fit',
    price: 15.99,
    category: MENS,
    image: `${IMG}/71YXzeOuslL._AC_UY879_t.png`,
  },
  {
    id: 5,
    name: "John Hardy Women's Legends Naga Bracelet",
    price: 695.0,
    category: JEWELRY,
    image: `${IMG}/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png`,
  },
  {
    id: 6,
    name: 'Solid Gold Petite Micropave Ring',
    price: 168.0,
    category: JEWELRY,
    image: `${IMG}/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png`,
  },
  {
    id: 7,
    name: 'White Gold Plated Princess Ring',
    price: 9.99,
    category: JEWELRY,
    image: `${IMG}/71YAIFU48IL._AC_UL640_QL65_ML3_t.png`,
  },
  {
    id: 8,
    name: 'Pierced Owl Rose Gold Tunnel Earrings',
    price: 10.99,
    category: JEWELRY,
    image: `${IMG}/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png`,
  },
  {
    id: 9,
    name: 'WD 2TB Elements Portable External Hard Drive',
    price: 64.0,
    category: ELECTRONICS,
    image: `${IMG}/61IBBVJvSDL._AC_SY879_t.png`,
  },
  {
    id: 10,
    name: 'SanDisk SSD PLUS 1TB Internal SSD',
    price: 109.0,
    category: ELECTRONICS,
    image: `${IMG}/61U7T1koQqL._AC_SX679_t.png`,
  },
  {
    id: 11,
    name: 'Silicon Power 256GB SSD',
    price: 109.0,
    category: ELECTRONICS,
    image: `${IMG}/71kWymZ+c+L._AC_SX679_t.png`,
  },
  {
    id: 12,
    name: 'WD 4TB Gaming Drive for PlayStation 4',
    price: 114.0,
    category: ELECTRONICS,
    image: `${IMG}/61mtL65D4cL._AC_SX679_t.png`,
  },
  {
    id: 13,
    name: 'Acer SB220Q bi 21.5" Full HD Monitor',
    price: 599.0,
    category: ELECTRONICS,
    image: `${IMG}/81QpkIctqPL._AC_SX679_t.png`,
  },
  {
    id: 14,
    name: 'Samsung 49-Inch CHG90 Curved Gaming Monitor',
    price: 999.99,
    category: ELECTRONICS,
    image: `${IMG}/81Zt42ioCgL._AC_SX679_t.png`,
  },
  {
    id: 15,
    name: "BIYLACLESEN Women's 3-in-1 Snowboard Jacket",
    price: 56.99,
    category: WOMENS,
    image: `${IMG}/51Y5NI-I5jL._AC_UX679_t.png`,
  },
  {
    id: 16,
    name: "Lock and Love Women's Removable Hooded Jacket",
    price: 29.95,
    category: WOMENS,
    image: `${IMG}/81XH0e8fefL._AC_UY879_t.png`,
  },
  {
    id: 17,
    name: 'Rain Jacket Women Windbreaker Striped',
    price: 39.99,
    category: WOMENS,
    image: `${IMG}/71HblAHs5xL._AC_UY879_-2t.png`,
  },
  {
    id: 18,
    name: "MBJ Women's Solid Short Sleeve Boat Neck V",
    price: 9.85,
    category: WOMENS,
    image: `${IMG}/71z3kpMAYsL._AC_UY879_t.png`,
  },
  {
    id: 19,
    name: "Opna Women's Short Sleeve Moisture T-Shirt",
    price: 7.95,
    category: WOMENS,
    image: `${IMG}/51eg55uWmdL._AC_UX679_t.png`,
  },
  {
    id: 20,
    name: 'DANVOUY Womens Casual Cotton T-Shirt',
    price: 12.99,
    category: WOMENS,
    image: `${IMG}/61pHAEJ4NML._AC_UX679_t.png`,
  },
];

export const COUNTRIES = [
  { value: 'PL', label: 'Poland' },
  { value: 'DE', label: 'Germany' },
  { value: 'FR', label: 'France' },
  { value: 'ES', label: 'Spain' },
  { value: 'IT', label: 'Italy' },
  { value: 'GB', label: 'United Kingdom' },
];

export const SHIPPING_METHODS = [
  { value: SHIPPING_METHOD.COURIER, label: 'Courier', description: 'To your door', price: 8 },
  {
    value: SHIPPING_METHOD.LOCKER,
    label: 'Parcel locker',
    description: 'Collect from a locker near you',
    price: 5,
  },
  {
    value: SHIPPING_METHOD.STORE,
    label: 'Pick up in store',
    description: 'Collect from the store',
    price: 0,
  },
];

export const PAYMENT_METHODS = [
  { value: PAYMENT_METHOD.CARD, label: 'Card', description: 'Visa, Mastercard' },
  { value: PAYMENT_METHOD.BLIK, label: 'BLIK', description: 'Code from your banking app' },
  {
    value: PAYMENT_METHOD.CASH_ON_DELIVERY,
    label: 'Cash on delivery',
    description: 'Pay the courier',
  },
];
