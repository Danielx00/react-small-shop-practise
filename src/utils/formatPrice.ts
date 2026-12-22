import { SHOP_CURRENCY, SHOP_LOCALE } from '../config/shop';

const priceFormatter = new Intl.NumberFormat(SHOP_LOCALE, {
  style: 'currency',
  currency: SHOP_CURRENCY,
});

export const formatPrice = (value: number) => priceFormatter.format(value);
