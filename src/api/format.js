import { readRestaurantCache } from './restaurant-cache.js';

export function getCurrencySymbol(restaurant) {
  const r = restaurant || readRestaurantCache();
  const sym = r?.currency?.symbol;
  if (sym) return sym;
  const code = r?.currency?.code;
  if (code === 'EGP') return 'E';
  if (code === 'USD') return '$';
  if (code === 'GBP') return '£';
  return code || '£';
}

export function formatPrice(amount, restaurant) {
  const sym = getCurrencySymbol(restaurant);
  const n = Number(amount) || 0;
  return `${sym}${n.toFixed(2)}`;
}
