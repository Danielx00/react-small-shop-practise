// Prices are decimals (e.g. 109.95). Sum them as integer cents so floating-point
// errors don't accumulate (0.1 + 0.2 !== 0.3).
export const toCents = (amount: number) => Math.round(amount * 100);

export const fromCents = (cents: number) => cents / 100;

export const lineTotal = (price: number, quantity: number) => fromCents(toCents(price) * quantity);
