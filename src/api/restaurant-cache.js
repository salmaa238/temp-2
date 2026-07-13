const KEY = 'storefront_restaurant_cache_v1';

export function readRestaurantCache() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

export function writeRestaurantCache(data) {
  if (!data) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch (_) {
    // ignore
  }
}

export function clearRestaurantCache() {
  try {
    localStorage.removeItem(KEY);
  } catch (_) {
    // ignore
  }
}
