const BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const RESTAURANT_TOKEN = import.meta.env.VITE_RESTAURANT_TOKEN || '';
const CUSTOMER_TOKEN_KEY = 'storefront_customer_token';

function buildUrl(path, { lang } = {}) {
  let url = BASE_URL + path;
  if (lang) {
    url += (url.includes('?') ? '&' : '?') + 'lang=' + encodeURIComponent(lang);
  }
  return url;
}

export function getCustomerToken() {
  try {
    return localStorage.getItem(CUSTOMER_TOKEN_KEY) || '';
  } catch (_) {
    return '';
  }
}

export function setCustomerToken(token) {
  try {
    if (token) localStorage.setItem(CUSTOMER_TOKEN_KEY, token);
    else localStorage.removeItem(CUSTOMER_TOKEN_KEY);
  } catch (_) {
    // ignore
  }
}

export function clearCustomerToken() {
  setCustomerToken(null);
}

export class ApiError extends Error {
  constructor(message, status, body) {
    super(message);
    this.status = status;
    this.body = body;
  }
}

export function apiFetchSync(path, { lang } = {}) {
  if (!BASE_URL) return null;
  if (!RESTAURANT_TOKEN) return null;

  const xhr = new XMLHttpRequest();
  xhr.open('GET', buildUrl(path, { lang }), false);
  xhr.setRequestHeader('Accept', 'application/json');
  xhr.setRequestHeader('X-Restaurant-Token', RESTAURANT_TOKEN);
  const customerToken = getCustomerToken();
  if (customerToken) {
    xhr.setRequestHeader('Authorization', `Bearer ${customerToken}`);
  }
  xhr.send(null);

  if (xhr.status < 200 || xhr.status >= 300) return null;

  try {
    return JSON.parse(xhr.responseText);
  } catch (_) {
    return null;
  }
}

export async function apiFetch(path, { method = 'GET', body, headers = {}, lang } = {}) {
  if (!BASE_URL) throw new ApiError('VITE_API_BASE_URL is not set', 0, null);
  if (!RESTAURANT_TOKEN) throw new ApiError('VITE_RESTAURANT_TOKEN is not set', 0, null);

  const customerToken = getCustomerToken();
  const finalHeaders = {
    Accept: 'application/json',
    'X-Restaurant-Token': RESTAURANT_TOKEN,
    ...(customerToken ? { Authorization: `Bearer ${customerToken}` } : {}),
    ...headers,
  };

  const init = { method, headers: finalHeaders };
  if (body !== undefined && body !== null) {
    finalHeaders['Content-Type'] = 'application/json';
    init.body = typeof body === 'string' ? body : JSON.stringify(body);
  }

  let res;
  try {
    res = await fetch(buildUrl(path, { lang }), init);
  } catch (e) {
    throw new ApiError('Network error: ' + e.message, 0, null);
  }

  const text = await res.text();
  let json = null;
  if (text) {
    try {
      json = JSON.parse(text);
    } catch (_) {
      // leave as null
    }
  }

  if (!res.ok) {
    const msg = (json && json.message) || `${method} ${path} failed (${res.status})`;
    throw new ApiError(msg, res.status, json);
  }

  return json;
}

export const apiGet = (path, opts) => apiFetch(path, { ...opts, method: 'GET' });
export const apiPost = (path, body, opts) => apiFetch(path, { ...opts, method: 'POST', body });
export const apiPatch = (path, body, opts) => apiFetch(path, { ...opts, method: 'PATCH', body });
export const apiDelete = (path, opts) => apiFetch(path, { ...opts, method: 'DELETE' });
