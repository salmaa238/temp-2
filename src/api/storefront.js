import { apiGet, apiPost, apiPatch, apiDelete, setCustomerToken } from './client.js';

function unwrap(json) {
  return json?.data ?? null;
}

export const storefrontApi = {
  getRestaurant: (opts) => apiGet('/restaurant', opts).then(unwrap),
  getCategories: (opts) => apiGet('/categories', opts).then(unwrap),
  getMenu: (opts) => apiGet('/menu', opts).then(unwrap),
  getMenuItem: (id, opts) => apiGet(`/menu/${id}`, opts).then(unwrap),
  getOffers: (opts) => apiGet('/offers', opts).then(unwrap),
  getPaymentMethods: (orderType, opts = {}) =>
    apiGet(`/payment-methods?order_type=${encodeURIComponent(orderType)}`, opts).then(unwrap),
  getLoyaltySettings: (opts) => apiGet('/loyalty/settings', opts).then(unwrap),
  getTables: (opts) => apiGet('/tables', opts).then(unwrap),
  getTableByHash: (hash, opts) => apiGet(`/tables/${hash}`, opts).then(unwrap),
  getPolicy: (slug, opts) => apiGet(`/policies/${slug}`, opts).then(unwrap),

  register: (body, opts) => apiPost('/auth/register', body, opts),
  login: (body, opts) => apiPost('/auth/login', body, opts),
  sendOtp: (body, opts) => apiPost('/auth/otp/send', body, opts),
  verifyOtp: (body, opts) => apiPost('/auth/otp/verify', body, opts),
  logout: (opts) => apiPost('/auth/logout', null, opts),

  createOrder: (body, opts) => apiPost('/orders', body, opts),
  payPaymob: (orderId, body, opts) => apiPost(`/orders/${orderId}/pay-paymob`, body, opts),
  validatePromo: (body, opts) => apiPost('/validate-promo', body, opts),
  createBooking: (body, opts) => apiPost('/bookings', body, opts),
  createWaiterRequest: (body, opts) => apiPost('/waiter-requests', body, opts),

  getMe: (opts) => apiGet('/me', opts).then(unwrap),
  updateMe: (body, opts) => apiPatch('/me', body, opts).then(unwrap),
  getAddresses: (opts) => apiGet('/addresses', opts).then(unwrap),
  createAddress: (body, opts) => apiPost('/addresses', body, opts).then(unwrap),
  updateAddress: (id, body, opts) => apiPatch(`/addresses/${id}`, body, opts).then(unwrap),
  deleteAddress: (id, opts) => apiDelete(`/addresses/${id}`, opts),
  getOrders: (opts) => apiGet('/orders', opts).then(unwrap),
  getOrder: (id, opts) => apiGet(`/orders/${id}`, opts).then(unwrap),
  reorder: (id, opts) => apiPost(`/orders/${id}/reorder`, null, opts).then(unwrap),
  orderHelp: (id, body, opts) => apiPost(`/orders/${id}/help`, body, opts),
  getBookings: (opts) => apiGet('/bookings', opts).then(unwrap),
  getLoyaltyMe: (subtotal, opts = {}) =>
    apiGet(`/loyalty/me?subtotal=${encodeURIComponent(subtotal)}`, opts).then(unwrap),
  previewLoyalty: (body, opts) => apiPost('/loyalty/preview', body, opts).then(unwrap),

  saveAuthToken(response) {
    const token = response?.data?.token ?? response?.token;
    if (token) setCustomerToken(token);
    return response;
  },
};

export default storefrontApi;
