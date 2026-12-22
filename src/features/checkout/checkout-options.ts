import { PAYMENT_METHOD, SHIPPING_METHOD } from '../../types/Checkout/checkout.types';

export const COUNTRIES = [
  { value: 'PL', label: 'Poland' },
  { value: 'DE', label: 'Germany' },
  { value: 'FR', label: 'France' },
  { value: 'ES', label: 'Spain' },
  { value: 'IT', label: 'Italy' },
  { value: 'GB', label: 'United Kingdom' },
] as const;

export const DEFAULT_COUNTRY = 'PL';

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
] as const;

export const PAYMENT_METHODS = [
  { value: PAYMENT_METHOD.CARD, label: 'Card', description: 'Visa, Mastercard' },
  { value: PAYMENT_METHOD.BLIK, label: 'BLIK', description: 'Code from your banking app' },
  {
    value: PAYMENT_METHOD.CASH_ON_DELIVERY,
    label: 'Cash on delivery',
    description: 'Pay the courier',
  },
] as const;


export const getShippingPrice = (method?: string) =>
  SHIPPING_METHODS.find(({ value }) => value === method)?.price;
