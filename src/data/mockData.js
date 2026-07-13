import { apiFetchSync } from '../api/client.js';

function toArray(value) {
  return Array.isArray(value) ? value : [];
}

function toObject(value) {
  return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
}

function normalizeHours(value) {
  return toArray(value).map((entry) => {
    if (typeof entry === 'string') return { day: entry, time: '' };
    const item = toObject(entry);
    return { day: item.day || item.label || item.name || '', time: item.time || item.hours || item.range || '' };
  });
}

function normalizeRestaurant(value, lang = 'en') {
  const data = toObject(value);
  const locale = toObject(data[lang] || data.en || data.ar);
  return {
    id: data.id || data.slug || data.name || 'restaurant',
    name: locale.name || data.name || data.title || 'Restaurant',
    tagline: locale.tagline || data.tagline || data.subtitle || '',
    heroImage: locale.heroImage || data.heroImage || data.hero_image || data.image || '',
    fireImage: locale.fireImage || data.fireImage || data.fire_image || data.image || '',
    ambientImage: locale.ambientImage || data.ambientImage || data.ambient_image || data.image || '',
    address: locale.address || data.address || data.location || '',
    phone: locale.phone || data.phone || '',
    email: locale.email || data.email || '',
    hours: normalizeHours(locale.hours || data.hours || data.openingHours || data.opening_hours || []),
  };
}

export function getRestaurant(lang = 'en') {
  try {
    const payload = apiFetchSync('/restaurant', { lang });
    const data = payload && typeof payload === 'object' && 'data' in payload ? payload.data : payload;
    return normalizeRestaurant(data, lang);
  } catch (_) {
    return normalizeRestaurant(null, lang);
  }
}

export function getCategories(lang = 'en') {
  try {
    const payload = apiFetchSync('/categories', { lang });
    const data = payload && typeof payload === 'object' && 'data' in payload ? payload.data : payload;
    return toArray(Array.isArray(data) ? data : data?.items || data?.results || []);
  } catch (_) {
    return [];
  }
}

export const categories = (() => {
  const payload = apiFetchSync('/categories');
  const data = payload && payload.data ? payload.data : payload;
  const list = Array.isArray(data) ? data : toArray(data?.items || data?.results || []);
  if (list.length) {
    return list.map((item) => ({ id: item.id || item.slug || item.name, tKey: item.tKey || item.key || item.slug || item.name }));
  }
  return [
    { id: 'caviar', tKey: 'categories.caviar' },
    { id: 'oysters', tKey: 'categories.oysters' },
    { id: 'grill', tKey: 'categories.grill' },
    { id: 'sides', tKey: 'categories.sides' },
    { id: 'desserts', tKey: 'categories.desserts' },
    { id: 'wine', tKey: 'categories.wine' },
  ];
})();

const menuRaw = [
  {
    id: 'm1', categoryId: 'caviar',
    en: { name: 'Oscietra Caviar', description: '30g, blinis, crème fraîche, lemon.' },
    ar: { name: 'كافيار أوسيترا', description: '٣٠ غ، بليني، كريم فريش، ليمون.' },
    price: 95, image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.signature', 'tags.limited'],
  },
  {
    id: 'm2', categoryId: 'caviar',
    en: { name: 'Steak Tartare', description: 'Hand-cut sirloin, capers, shallot, mustard oil, sourdough.' },
    ar: { name: 'تارتار الستيك', description: 'سيرلوين مقطع يدوياً، كبر، كراث، زيت الخردل، خبز عجين مخمر.' },
    price: 24, image: 'https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.signature'],
  },
  {
    id: 'm3', categoryId: 'oysters',
    en: { name: 'Mersea Rock Oysters', description: 'Six, half-shell, mignonette, fresh horseradish.' },
    ar: { name: 'محار ميرسي', description: 'ستة، نصف صدفة، مينيونيت، فجل حار طازج.' },
    price: 22, image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.new'],
  },
  {
    id: 'm4', categoryId: 'oysters',
    en: { name: 'Yellowfin Tuna Crudo', description: 'Bluefin, smoked olive oil, sea salt, basil.' },
    ar: { name: 'كرودو تونة صفراء', description: 'تونة، زيت زيتون مدخّن، ملح بحر، ريحان.' },
    price: 28, image: 'https://images.unsplash.com/photo-1535007813616-79dc02ba4021?auto=format&fit=crop&w=800&q=80',
    tagKeys: [],
  },
  {
    id: 'm5', categoryId: 'grill',
    en: { name: 'Dry-Aged Ribeye', description: '450g, 60-day aged, bone marrow butter, watercress.' },
    ar: { name: 'ريب آي معتّق', description: '٤٥٠غ، معتّق ٦٠ يوماً، زبدة نخاع العظم، رشاد الماء.' },
    price: 68, image: 'https://images.unsplash.com/photo-1546964124-0cce460f38ef?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.signature', 'tags.dryAged'],
    variationKeys: [{ key: 'doneness.rare', delta: 0 }, { key: 'doneness.medium', delta: 0 }, { key: 'doneness.well', delta: 0 }],
    modifierKeys: [{ key: 'mods.peppercorn', price: 4 }, { key: 'mods.bordelaise', price: 6 }, { key: 'mods.truffle', price: 12 }],
  },
  {
    id: 'm6', categoryId: 'grill',
    en: { name: 'Chateaubriand for Two', description: '600g centre cut, béarnaise, frites, market greens.' },
    ar: { name: 'شاتوبريان لشخصين', description: '٦٠٠غ من القلب، بيرنيز، بطاطس مقلية، خضار الموسم.' },
    price: 145, image: 'https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.signature', 'tags.dryAged'],
  },
  {
    id: 'm7', categoryId: 'grill',
    en: { name: 'Native Lobster, Grilled', description: 'Half, garlic-parsley butter, charred lemon.' },
    ar: { name: 'كركند محلي، مشوي', description: 'نصف، زبدة الثوم والبقدونس، ليمون مشوي.' },
    price: 54, image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.limited'],
  },
  {
    id: 'm8', categoryId: 'sides',
    en: { name: 'Triple-Cooked Chips', description: 'Beef dripping, smoked sea salt.' },
    ar: { name: 'بطاطس مطبوخة ثلاثاً', description: 'دهن البقر، ملح بحر مدخّن.' },
    price: 9, image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80',
    tagKeys: [],
  },
  {
    id: 'm9', categoryId: 'sides',
    en: { name: 'Charred Hispi Cabbage', description: 'Anchovy butter, hazelnut, parsley.' },
    ar: { name: 'ملفوف هيسبي مشوي', description: 'زبدة الأنشوجة، بندق، بقدونس.' },
    price: 11, image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab12?auto=format&fit=crop&w=800&q=80',
    tagKeys: [],
  },
  {
    id: 'm10', categoryId: 'desserts',
    en: { name: 'Bone Marrow Crème Brûlée', description: 'Vanilla, sea salt, charred crust.' },
    ar: { name: 'كريم بروليه بنخاع العظم', description: 'فانيلا، ملح بحر، قشرة مكرملة.' },
    price: 12, image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.signature'],
  },
  {
    id: 'm11', categoryId: 'wine',
    en: { name: 'Château Lynch-Bages 2015', description: 'Pauillac. Cassis, cedar, graphite. By the bottle.' },
    ar: { name: 'شاتو لينش‑باج ٢٠١٥', description: 'بويّاك. كاسيس، أرز، غرافيت. للزجاجة.' },
    price: 220, image: 'https://images.unsplash.com/photo-1474722883778-792e7990302f?auto=format&fit=crop&w=800&q=80',
    tagKeys: ['tags.pairing'],
  },
  {
    id: 'm12', categoryId: 'wine',
    en: { name: 'Old Fashioned', description: 'Rye, demerara, orange, smoked over oak.' },
    ar: { name: 'أولد فاشن', description: 'وسكي راي، سكر ديميرارا، برتقال، تدخين بلوط.' },
    price: 14, image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=800&q=80',
    tagKeys: [],
  },
];

const donenessAr = { 'doneness.rare': 'نيء (Rare)', 'doneness.medium': 'متوسط (Medium)', 'doneness.well': 'مكتمل (Well)' };
const donenessEn = { 'doneness.rare': 'Rare', 'doneness.medium': 'Medium', 'doneness.well': 'Well done' };
const modsAr = { 'mods.peppercorn': 'صلصة الفلفل الأسود', 'mods.bordelaise': 'صلصة بوردليه', 'mods.truffle': 'كمأة سوداء' };
const modsEn = { 'mods.peppercorn': 'Peppercorn sauce', 'mods.bordelaise': 'Bordelaise', 'mods.truffle': 'Black truffle' };

function localKey(map, key) { return map[key] || key; }

export function getMenuItems(t, lang = 'en') {
  const payload = apiFetchSync('/menu', { lang });
  const data = payload && payload.data ? payload.data : payload;
  if (Array.isArray(data) && data.length) {
    return data.map((item) => ({
      id: item.id,
      categoryId: item.category_id || item.categoryId || item.category || item.categoryId,
      name: item.name || item.title || item.display_name || '',
      description: item.description || item.details || '',
      price: item.price || item.amount || 0,
      image: item.image || item.image_url || '',
      tags: [],
      variations: [],
      modifiers: [],
    }));
  }

  return menuRaw.map((m) => {
    const loc = m[lang] || m.en;
    return {
      id: m.id,
      categoryId: m.categoryId,
      name: loc.name,
      description: loc.description,
      price: m.price,
      image: m.image,
      tags: (m.tagKeys || []).map((k) => t(k)),
      variations: (m.variationKeys || []).map((v) => ({
        name: lang === 'ar' ? localKey(donenessAr, v.key) : localKey(donenessEn, v.key),
        delta: v.delta,
      })),
      modifiers: (m.modifierKeys || []).map((mod) => ({
        name: lang === 'ar' ? localKey(modsAr, mod.key) : localKey(modsEn, mod.key),
        price: mod.price,
      })),
    };
  });
}

export const mockOrders = [
  {
    id: 'DT-1041', date: '2026-05-12', statusKey: 'orders.delivered',
    total: 184.5, typeKey: 'cart.delivery',
    items: [
      { ref: 'm5', fallback: 'Dry-Aged Ribeye', qty: 1, price: 68 },
      { ref: 'm8', fallback: 'Triple-Cooked Chips', qty: 2, price: 9 },
      { ref: 'm12', fallback: 'Old Fashioned', qty: 2, price: 14 },
    ],
  },
  {
    id: 'DT-1029', date: '2026-04-28', statusKey: 'orders.cancelled',
    total: 22, typeKey: 'cart.pickup',
    items: [{ ref: 'm3', fallback: 'Mersea Rock Oysters', qty: 1, price: 22 }],
  },
  {
    id: 'DT-1014', date: '2026-04-09', statusKey: 'orders.delivered',
    total: 312, typeKey: 'cart.dinein',
    items: [
      { ref: 'm6', fallback: 'Chateaubriand for Two', qty: 1, price: 145 },
      { ref: 'm9', fallback: 'Charred Hispi Cabbage', qty: 1, price: 11 },
      { ref: 'm11', fallback: 'Château Lynch-Bages 2015', qty: 1, price: 220 },
    ],
  },
];

export function getOrders(t, lang = 'en') {
  return toArray(mockOrders).map((o) => ({
    ...o,
    status: t(o.statusKey),
    type: t(o.typeKey),
    items: toArray(o.items).map((it) => {
      const raw = menuRaw.find((m) => m.id === it.ref);
      return { ...it, name: raw ? (raw[lang] || raw.en).name : it.fallback };
    }),
  }));
}

export const mockAddressesBase = [
  {
    id: 'a1', isDefault: true,
    en: { label: 'Home', line1: '34 Cleveland Street', city: 'London', zip: 'W1T 4JE' },
    ar: { label: 'المنزل', line1: '٣٤ شارع كليفلاند', city: 'لندن', zip: 'W1T 4JE' },
  },
  {
    id: 'a2', isDefault: false,
    en: { label: 'The Office', line1: '180 Borough High Street', city: 'London', zip: 'SE1 1LH' },
    ar: { label: 'المكتب', line1: '١٨٠ شارع برو هاي', city: 'لندن', zip: 'SE1 1LH' },
  },
];

export function getAddresses(lang = 'en') {
  return toArray(mockAddressesBase).map((a) => ({ id: a.id, isDefault: a.isDefault, ...toObject(a[lang] || a.en) }));
}

export const mockBookingsBase = [
  { id: 'DT-RES-401', date: '2026-05-23', time: '7:30 PM', party: 4, statusKey: 'bookings.confirmed', en: { notes: 'Window banquette if free.' }, ar: { notes: 'مقعد بجانب النافذة إن أمكن.' } },
  { id: 'DT-RES-388', date: '2026-04-30', time: '8:00 PM', party: 2, statusKey: 'bookings.completed', en: { notes: '' }, ar: { notes: '' } },
  { id: 'DT-RES-374', date: '2026-03-15', time: '6:30 PM', party: 6, statusKey: 'bookings.cancelled', en: { notes: 'Birthday — cake.' }, ar: { notes: 'عيد ميلاد — كعكة.' } },
];

export function getBookings(t, lang = 'en') {
  return toArray(mockBookingsBase).map((b) => ({ id: b.id, date: b.date, time: b.time, party: b.party, status: t(b.statusKey), notes: toObject(b[lang] || b.en).notes }));
}

export const tables = Array.from({ length: 12 }, (_, i) => ({
  id: `T${(i + 1).toString().padStart(2, '0')}`,
  seats: [2, 2, 4, 4, 6][i % 5],
  status: i === 2 || i === 7 ? 'occupied' : 'available',
}));

export const reviews = {
  en: [
    { author: 'The Times', quote: 'A chophouse for grown-ups — quiet, certain, very good.', stars: 5 },
    { author: 'Time Out London', quote: 'The ribeye is one of the best in the city right now.', stars: 5 },
    { author: 'Hot Dinners', quote: 'A short menu, faultlessly executed. Bring your appetite and a friend.', stars: 5 },
  ],
  ar: [
    { author: 'ذا تايمز', quote: 'مطعم لحوم للكبار — هادئ، واثق، وممتاز جداً.', stars: 5 },
    { author: 'تايم آوت لندن', quote: 'الريب آي من بين الأفضل في المدينة حالياً.', stars: 5 },
    { author: 'هوت دينرز', quote: 'قائمة قصيرة، تنفيذ لا تشوبه شائبة. اصطحب صديقاً وشهيتك.', stars: 5 },
  ],
};
