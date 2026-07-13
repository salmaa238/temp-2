import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useOrder, useMenu, useRestaurant, api } from '../api/hooks.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';
import { formatPrice } from '../api/format.js';

export default function Reorder() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, isRtl } = useT();
  const { addItem, setDrawerOpen, setOrderType, orderType } = useCart();
  const { data: order, loading: loadingOrder, error: orderError, reload } = useOrder(id);
  const { data: menuItems } = useMenu();
  const { data: restaurant } = useRestaurant();
  const [lines, setLines] = useState([]);
  const [loadingReorder, setLoadingReorder] = useState(false);
  const fp = (n) => formatPrice(n, restaurant);

  useEffect(() => {
    if (!order) return;
    setLines(
      (order.items || []).map((it) => {
        const m = (menuItems || []).find((mi) => mi.id === it.menuItemId || mi.name === it.name);
        return {
          id: it.menuItemId || it.name,
          name: it.name,
          qty: it.qty,
          price: m?.price ?? it.price,
          image: m?.image || '',
          include: !!m?.available,
          available: !!m?.available,
          menuId: m?.id || it.menuItemId,
        };
      })
    );
  }, [order, menuItems]);

  const orderTypes = [
    { id: 'dinein', label: t('cart.dinein'), icon: Icons.table },
    { id: 'pickup', label: t('cart.pickup'), icon: Icons.store },
    { id: 'delivery', label: t('cart.delivery'), icon: Icons.truck },
  ];

  const toggleInclude = (idx) => setLines((ls) => ls.map((l, i) => (i === idx ? { ...l, include: !l.include } : l)));
  const setQty = (idx, delta) => setLines((ls) => ls.map((l, i) => (i === idx ? { ...l, qty: Math.max(1, l.qty + delta) } : l)));

  const selected = lines.filter((l) => l.include && l.available);
  const subtotal = selected.reduce((s, l) => s + l.price * l.qty, 0);

  const loadFromApi = async () => {
    setLoadingReorder(true);
    try {
      const data = await api.reorder(id);
      const items = data?.items || data || [];
      if (Array.isArray(items)) {
        items.forEach((it) => {
          addItem({
            key: `${it.menu_item_id || it.id}|reorder|${Date.now()}`,
            id: it.menu_item_id || it.id,
            name: it.name,
            image: '',
            variation: it.variation_name,
            variationId: it.menu_item_variation_id,
            modifierOptionIds: it.modifier_option_ids || [],
            modifiers: [],
            note: it.note || '',
            unitPrice: it.price || 0,
            qty: it.qty || 1,
          });
        });
        setDrawerOpen(true);
        navigate('/');
      }
    } catch (_) {
      addAllManual();
    } finally {
      setLoadingReorder(false);
    }
  };

  const addAllManual = () => {
    selected.forEach((l) =>
      addItem({
        key: `${l.menuId || l.id}|reorder|${l.qty}`,
        id: l.menuId || l.id,
        name: l.name,
        image: l.image,
        variation: null,
        modifiers: [],
        note: `${t('reorder.eyebrowPrefix')} ${order?.id}`,
        unitPrice: l.price,
        qty: l.qty,
      })
    );
    setDrawerOpen(true);
    navigate('/');
  };

  if (loadingOrder && !order) return <LoadingBlock />;
  if (orderError && !order) return <ErrorBlock error={orderError} onRetry={reload} />;

  return (
    <>
      <PageHeader eyebrow={`${t('reorder.eyebrowPrefix')} ${order?.id || id}`} title={t('reorder.title')} subtitle={t('reorder.subtitle')}>
        <button onClick={() => navigate(-1)} className="btn-outline-gold !py-2"><Icon d={isRtl ? Icons.chevronRight : Icons.chevronLeft} className="h-3.5 w-3.5" />{t('common.back')}</button>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="border border-coal-700 bg-coal-900/60">
            <div className="border-b border-coal-700 px-6 py-4">
              <div className="font-display text-xl text-cream-100">{t('reorder.itemsFrom')} {order?.id}</div>
              <div className="text-[10px] uppercase tracking-widest2 text-gold-400 mt-1">{t('reorder.originallyOn')} {order?.date}</div>
            </div>
            <ul className="divide-y divide-coal-700">
              {lines.map((l, idx) => (
                <li key={`${l.id}-${idx}`} className={`flex gap-4 p-5 ${!l.include ? 'opacity-50' : ''}`}>
                  {l.image && <img src={l.image} alt={l.name} className="h-20 w-20 flex-shrink-0 object-cover grayscale" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-display text-lg text-cream-100">{l.name}</div>
                        <div className="text-sm text-gold-300">{fp(l.price)} {t('common.eachShort')}</div>
                      </div>
                      <label className="flex cursor-pointer items-center gap-2 text-[10px] uppercase tracking-widest2 text-cream-500">
                        <input type="checkbox" checked={l.include} onChange={() => toggleInclude(idx)} disabled={!l.available} className="h-4 w-4 accent-gold-400" />
                        {t('reorder.include')}
                      </label>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center border border-coal-700">
                        <button onClick={() => setQty(idx, -1)} disabled={!l.include} className="grid h-8 w-8 place-content-center text-cream-100 hover:bg-coal-700 disabled:opacity-40"><Icon d={Icons.minus} className="h-3 w-3" /></button>
                        <span className="w-8 text-center text-sm font-medium">{l.qty}</span>
                        <button onClick={() => setQty(idx, 1)} disabled={!l.include} className="grid h-8 w-8 place-content-center text-cream-100 hover:bg-coal-700 disabled:opacity-40"><Icon d={Icons.plus} className="h-3 w-3" /></button>
                      </div>
                      <div className="font-display text-lg text-gold-300">{fp(l.price * l.qty)}</div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-4">
            <div className="border border-coal-700 bg-coal-900/60 p-5">
              <div className="label">{t('cart.orderType')}</div>
              <div className="grid grid-cols-3 gap-2">
                {orderTypes.map((ty) => (
                  <button key={ty.id} onClick={() => setOrderType(ty.id)} className={`flex flex-col items-center gap-1 border px-2 py-3 text-[10px] uppercase tracking-widest2 ${orderType === ty.id ? 'border-gold-400 bg-gold-400/10 text-gold-300' : 'border-coal-700 text-cream-100/70'}`}>
                    <Icon d={ty.icon} className="h-4 w-4" />{ty.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="border border-coal-700 bg-coal-900/60 p-5">
              <div className="mb-3 text-[10px] uppercase tracking-widest2 text-gold-400">{t('reorder.summary')}</div>
              <div className="flex items-center justify-between text-sm text-cream-100/80"><span>{selected.length} {t('common.items')}</span><span>{fp(subtotal)}</span></div>
              <div className="mt-3 flex items-center justify-between border-t border-coal-700 pt-3"><span className="text-[10px] uppercase tracking-widest2 text-gold-400">{t('common.total')}</span><span className="font-display text-2xl text-gold-300">{fp(subtotal)}</span></div>
              <button onClick={loadFromApi} disabled={selected.length === 0 || loadingReorder} className="btn-gold mt-5 w-full !py-3 disabled:opacity-50">
                {loadingReorder ? 'Loading…' : t('reorder.addToCart')}
              </button>
              <button onClick={addAllManual} disabled={selected.length === 0} className="btn-outline-gold mt-2 w-full !py-2">{t('reorder.addToCart')} (manual)</button>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
