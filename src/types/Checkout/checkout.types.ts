export const SHIPPING_METHOD = {
  COURIER: 'COURIER',
  LOCKER: 'LOCKER',
  STORE: 'STORE',
} as const;

export const PAYMENT_METHOD = {
  CARD: 'CARD',
  BLIK: 'BLIK',
  CASH_ON_DELIVERY: 'COD',
} as const;

export type SHIPPING_METHOD = (typeof SHIPPING_METHOD)[keyof typeof SHIPPING_METHOD];
export type PAYMENT_METHOD = (typeof PAYMENT_METHOD)[keyof typeof PAYMENT_METHOD];
