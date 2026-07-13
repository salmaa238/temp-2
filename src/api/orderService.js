export function buildOrderPayload({
  items = [],
  orderType = 'delivery',
  customer = {},
  address = '',
  paymentMethod = null,
  table = null,
  loyaltyPoints = 0,
  promoCode = null,
  note = '',
}) {
  if (!Array.isArray(items)) items = [];

  const payload = {
    order_type: orderType,
    items: items.map((it) => {
      const line = {
        menu_item_id: it.id,
        qty: Number(it.qty) || 1,
      };

      const trimmedNote = typeof it.note === 'string' ? it.note.trim() : '';
      if (trimmedNote) line.note = trimmedNote;
      if (it.variationId) line.menu_item_variation_id = it.variationId;
      if (Array.isArray(it.modifierOptionIds) && it.modifierOptionIds.length > 0) {
        line.modifier_option_ids = it.modifierOptionIds;
      }
      return line;
    }),
  };

  const trimmedNote = typeof note === 'string' ? note.trim() : '';
  if (trimmedNote) payload.note = trimmedNote;

  if (orderType === 'dinein' && table?.id) {
    payload.table_id = table.id;
  }

  const name = typeof customer?.name === 'string' ? customer.name.trim() : '';
  const phone = typeof customer?.phone === 'string' ? customer.phone.trim() : '';
  const phoneCode = typeof customer?.phoneCode === 'string' ? customer.phoneCode.trim() : '';
  const deliveryAddress = typeof customer?.address === 'string' ? customer.address.trim() : '';

  if (name) payload.customer_name = name;
  if (phone) payload.customer_phone = phone;
  if (phoneCode) payload.customer_phone_code = phoneCode;

  const addressText = typeof address === 'string' ? address.trim() : deliveryAddress;
  if (addressText) payload.delivery_address = addressText;

  if (paymentMethod?.key) {
    payload.payment_method = paymentMethod.key;
    payload.payment_method_label = paymentMethod.label || paymentMethod.key;
  }

  if (Number(loyaltyPoints) > 0) {
    payload.loyalty_points = Number(loyaltyPoints);
  }

  if (typeof promoCode === 'string' && promoCode.trim()) {
    payload.promo_code = promoCode.trim();
  }

  return payload;
}

export async function submitOrderToZad({
  apiClient,
  items = [],
  orderType = 'delivery',
  customer = {},
  address = '',
  paymentMethod = null,
  table = null,
  loyaltyPoints = 0,
  promoCode = null,
  note = '',
  storage = typeof sessionStorage !== 'undefined' ? sessionStorage : null,
}) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error('Cart is empty');
  }

  const payload = buildOrderPayload({
    items,
    orderType,
    customer,
    address,
    paymentMethod,
    table,
    loyaltyPoints,
    promoCode,
    note,
  });

  const res = await apiClient.createOrder(payload);
  const order = res?.data ?? null;
  const orderId = order?.id;

  if (storage && orderId && order) {
    try {
      storage.setItem(`order:${orderId}`, JSON.stringify(order));
    } catch (_) {
      // ignore storage failures
    }
  }

  return { orderId, order, payload, response: res };
}
