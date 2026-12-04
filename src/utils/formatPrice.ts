export const formatPrice = (value: number, currency: string = 'EUR') =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(value);
