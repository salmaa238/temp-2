const PREFIX = 'order:';
const IDS_KEY = 'guest_order_ids';

export function saveGuestOrder(order) {
  if (!order?.id) return;
  try {
    sessionStorage.setItem(`${PREFIX}${order.id}`, JSON.stringify(order));
    const ids = JSON.parse(sessionStorage.getItem(IDS_KEY) || '[]');
    const idStr = String(order.id);
    if (!ids.includes(idStr)) {
      ids.unshift(idStr);
      sessionStorage.setItem(IDS_KEY, JSON.stringify(ids.slice(0, 30)));
    }
  } catch (_) {
    // ignore storage failures
  }
}

export function getGuestOrder(id) {
  if (!id) return null;
  try {
    const raw = sessionStorage.getItem(`${PREFIX}${id}`);
    return raw ? JSON.parse(raw) : null;
  } catch (_) {
    return null;
  }
}

export function getGuestOrderIds() {
  try {
    return JSON.parse(sessionStorage.getItem(IDS_KEY) || '[]');
  } catch (_) {
    return [];
  }
}
