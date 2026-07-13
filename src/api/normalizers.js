function toArray(value) {
  return Array.isArray(value) ? value : [];
}

function normalizeHours(hours) {
  return toArray(hours).flatMap((entry) => {
    if (typeof entry === 'string') return [{ day: entry, time: '' }];
    const days = toArray(entry.day);
    const time = entry.time || entry.hours || entry.range || '';
    if (days.length === 0) return [{ day: entry.label || entry.name || '', time }];
    return days.map((day) => ({ day, time }));
  });
}

export function normalizeRestaurant(data) {
  if (!data) return null;
  const header = data.header || {};
  return {
    id: data.id,
    hash: data.hash,
    name: data.name || '',
    tagline: data.tagline || header.text || '',
    heroImage: data.hero_image || header.hero_image || header.images?.[0]?.url || data.logo || '',
    fireImage: data.hero_image || header.hero_image || '',
    ambientImage: data.hero_image || header.hero_image || '',
    logo: data.logo || '',
    address: data.address || '',
    phone: data.phone != null ? String(data.phone) : '',
    email: data.email || '',
    hours: normalizeHours(data.hours),
    currency: data.currency || { code: 'EGP', symbol: 'E' },
    theme: data.theme || {},
    orderTypes: toArray(data.order_types),
    allowCustomerOrders: data.allow_customer_to_place_orders !== false,
    customerRequireLogin: !!data.customer_require_login,
    tableRequiredForDineIn: !!data.table_required_for_dine_in,
    waiterRequest: data.waiter_request || {},
    languages: toArray(data.languages),
    social: data.social || {},
  };
}

export function normalizeCategory(cat) {
  return {
    id: cat.id,
    name: cat.name || '',
    color: cat.color || '',
    sort: cat.sort ?? 0,
  };
}

export function normalizeMenuItem(item) {
  if (!item) return null;
  const basePrice = Number(item.best_offer?.final_price ?? item.price) || 0;
  const variations = toArray(item.variations).map((v) => ({
    id: v.id,
    name: v.name || `Option ${v.id}`,
    delta: Number(v.delta ?? v.price ?? 0) || 0,
    price: Number(v.price ?? v.delta ?? 0) || 0,
  }));
  const modifiers = toArray(item.modifiers).length
    ? toArray(item.modifiers).map((m) => ({
        id: m.id,
        groupId: m.group_id,
        name: m.name || '',
        price: Number(m.price) || 0,
      }))
    : toArray(item.modifier_groups).flatMap((g) =>
        toArray(g.options).map((o) => ({
          id: o.id,
          groupId: g.id,
          name: o.name || '',
          price: Number(o.price) || 0,
          isRequired: !!g.is_required,
          allowMultiple: !!g.allow_multiple_selection,
        }))
      );
  return {
    id: item.id,
    categoryId: item.category_id,
    name: item.name || '',
    description: item.description || '',
    price: basePrice,
    originalPrice: Number(item.price) || 0,
    image: item.image || '',
    tags: toArray(item.tags),
    available: item.available !== false && item.in_stock !== false,
    variations,
    modifiers,
    modifierGroups: toArray(item.modifier_groups),
    bestOffer: item.best_offer || null,
  };
}

export function normalizeTable(table) {
  const occupied = table.status === 'running' || table.status === 'occupied';
  return {
    id: table.id,
    hash: table.hash,
    label: table.name != null ? String(table.name) : String(table.id),
    seats: table.seats || 0,
    status: occupied ? 'occupied' : 'available',
    rawStatus: table.status,
    areaId: table.area_id,
  };
}

export function normalizeOrder(order, t) {
  if (!order) return null;
  const typeSlug = order.type || order.order_type || '';
  return {
    id: order.formatted || String(order.id),
    rawId: order.id,
    uuid: order.uuid,
    date: order.date || (order.created_at ? order.created_at.slice(0, 10) : ''),
    createdAt: order.created_at,
    status: order.display_status || order.effective_status || order.order_status || '',
    statusKey: order.order_status,
    effectiveStatus: order.effective_status,
    total: Number(order.total) || 0,
    subtotal: Number(order.subtotal) || 0,
    tax: Number(order.tax) || 0,
    deliveryFee: Number(order.delivery_fee) || 0,
    type: typeSlug,
    typeLabel: mapOrderTypeLabel(typeSlug, t),
    items: toArray(order.items).map((it) => ({
      name: it.name || '',
      qty: Number(it.qty) || 1,
      price: Number(it.price) || (Number(it.amount) / (Number(it.qty) || 1)) || 0,
      menuItemId: it.menu_item_id,
      note: it.note,
      variationName: it.variation_name,
    })),
    statusFlow: toArray(order.status_flow),
    trackerStep: order.tracker_step,
    deliveryAddress: order.delivery_address,
    isCancelled: !!order.is_cancelled,
    paymentMethod: order.payment_method,
  };
}

export function mapOrderTypeLabel(type, t) {
  if (!t) return type;
  const map = {
    dinein: t('cart.dinein'),
    dine_in: t('cart.dinein'),
    pickup: t('cart.pickup'),
    delivery: t('cart.delivery'),
  };
  return map[type] || type;
}

export function normalizeAddress(addr) {
  return {
    id: addr.id,
    label: addr.label || '',
    line1: addr.line1 || addr.address?.line1 || '',
    line2: addr.line2 || addr.address?.line2 || '',
    city: addr.city || addr.address?.city || '',
    zip: addr.zip || addr.address?.zip || '',
    isDefault: !!addr.is_default,
    latitude: addr.latitude,
    longitude: addr.longitude,
  };
}

export function normalizeBooking(booking, t) {
  const statusMap = {
    confirmed: t?.('bookings.confirmed') || 'Confirmed',
    completed: t?.('bookings.completed') || 'Completed',
    cancelled: t?.('bookings.cancelled') || 'Cancelled',
    pending: t?.('bookings.pending') || 'Pending',
  };
  return {
    id: booking.formatted || String(booking.id),
    rawId: booking.id,
    date: booking.date || '',
    time: booking.time || '',
    party: booking.party || booking.guests || 0,
    status: statusMap[booking.status] || booking.status || '',
    notes: booking.notes || '',
    occasion: booking.occasion || '',
  };
}
