import { useCallback, useEffect, useState } from 'react';
import { apiGet } from './client.js';
import { useT } from '../i18n/LanguageContext.jsx';
import { readRestaurantCache, writeRestaurantCache } from './restaurant-cache.js';
import { applyThemeFromRestaurant } from './theme.js';
import storefrontApi from './storefront.js';
import {
  normalizeRestaurant,
  normalizeCategory,
  normalizeMenuItem,
  normalizeOrder,
  normalizeTable,
  normalizeAddress,
  normalizeBooking,
} from './normalizers.js';
import { getGuestOrder } from './orderStorage.js';

function useApiResource(path, { deps = [], enabled = true, skip = false, pollMs = 0, transform } = {}) {
  const { lang } = useT();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(!skip);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    if (skip || !enabled || !path) return;
    setLoading(true);
    setError(null);
    try {
      const json = await apiGet(path, { lang });
      const raw = json?.data ?? null;
      setData(transform ? transform(raw) : raw);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [path, lang, enabled, skip, transform]);

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, lang, enabled, skip, ...deps]);

  useEffect(() => {
    if (!pollMs || skip || !enabled || !path) return;
    let cancelled = false;
    const tick = async () => {
      if (typeof document !== 'undefined' && document.hidden) return;
      try {
        const json = await apiGet(path, { lang });
        const raw = json?.data ?? null;
        if (!cancelled) setData(transform ? transform(raw) : raw);
      } catch (_) {
        // ignore polling errors
      }
    };
    const id = setInterval(tick, pollMs);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [path, lang, enabled, skip, pollMs, transform]);

  return { data, loading, error, reload };
}

export function useRestaurant() {
  const { lang } = useT();
  const [data, setData] = useState(() => {
    const cached = readRestaurantCache();
    return cached ? normalizeRestaurant(cached) : null;
  });
  const [loading, setLoading] = useState(!data);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    setError(null);
    if (!data) setLoading(true);
    try {
      const payload = await storefrontApi.getRestaurant({ lang });
      if (payload) {
        const normalized = normalizeRestaurant(payload);
        setData(normalized);
        writeRestaurantCache(payload);
        applyThemeFromRestaurant(payload);
      }
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  return { data, loading, error, reload };
}

export function useCategories() {
  return useApiResource('/categories', {
    transform: (raw) => (Array.isArray(raw) ? raw.map(normalizeCategory) : []),
  });
}

export function useMenu() {
  return useApiResource('/menu', {
    transform: (raw) => (Array.isArray(raw) ? raw.map(normalizeMenuItem).filter(Boolean) : []),
  });
}

export function useOffers() {
  return useApiResource('/offers');
}

export function useTables() {
  return useApiResource('/tables', {
    transform: (raw) => (Array.isArray(raw) ? raw.map(normalizeTable) : []),
  });
}

export function usePaymentMethods(orderType, { skip } = {}) {
  const { lang } = useT();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(!skip);
  const [error, setError] = useState(null);

  const reload = useCallback(async () => {
    if (skip || !orderType) return;
    setLoading(true);
    setError(null);
    try {
      const methods = await storefrontApi.getPaymentMethods(orderType, { lang });
      setData(Array.isArray(methods) ? methods : []);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [orderType, lang, skip]);

  useEffect(() => {
    reload();
  }, [reload]);

  return { data, loading, error, reload };
}

export function useBookings({ skip } = {}) {
  const { t } = useT();
  return useApiResource('/bookings', {
    skip,
    transform: (raw) => (Array.isArray(raw) ? raw.map((b) => normalizeBooking(b, t)) : []),
  });
}

export function useAddresses({ skip } = {}) {
  return useApiResource('/addresses', {
    skip,
    transform: (raw) => (Array.isArray(raw) ? raw.map(normalizeAddress) : []),
  });
}

export function useOrders({ skip, pollMs = 0 } = {}) {
  const { t } = useT();
  return useApiResource('/orders', {
    skip,
    pollMs,
    transform: (raw) => (Array.isArray(raw) ? raw.map((o) => normalizeOrder(o, t)) : []),
  });
}

export function useOrder(orderId, { skip, pollMs = 0, guestFallback = true } = {}) {
  const { t, lang } = useT();
  const path = orderId ? `/orders/${orderId}` : null;
  const apiResult = useApiResource(path, {
    skip: skip || !orderId,
    pollMs,
    transform: (raw) => normalizeOrder(raw, t),
  });

  const guestOrder = guestFallback && orderId ? getGuestOrder(orderId) : null;
  const guestNormalized = guestOrder ? normalizeOrder(guestOrder, t) : null;

  return {
    ...apiResult,
    data: apiResult.data || guestNormalized,
    isGuest: !apiResult.data && !!guestNormalized,
  };
}

export const useMe = ({ skip } = {}) => useApiResource('/me', { skip });

export const api = storefrontApi;
