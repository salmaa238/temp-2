import { useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import MenuItemCard, { ItemModal } from '../components/MenuItemCard.jsx';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useCategories, useMenu, useTables } from '../api/hooks.js';
import { submitOrderToZad } from '../api/orderService.js';
import { api } from '../api/hooks.js';
import { saveGuestOrder } from '../api/orderStorage.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';
import { formatPrice } from '../api/format.js';
import { useRestaurant } from '../api/hooks.js';

export default function TableOrdering() {
  const { t } = useT();
  const { data: menuItems, loading: loadingMenu, error: menuError, reload: reloadMenu } = useMenu();
  const { data: categories } = useCategories();
  const { data: tables, loading: loadingTables, error: tablesError, reload: reloadTables } = useTables();
  const { data: restaurant } = useRestaurant();
  const [params] = useSearchParams();
  const preset = params.get('table');
  const [selected, setSelected] = useState(preset || null);
  const [activeCat, setActiveCat] = useState('all');
  const [openItem, setOpenItem] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const { subtotal, itemCount, setDrawerOpen, setOrderType, setTableId, items } = useCart();
  const navigate = useNavigate();

  const visible = useMemo(
    () => (activeCat === 'all' ? (menuItems || []) : (menuItems || []).filter((m) => m.categoryId === activeCat)),
    [activeCat, menuItems]
  );

  const fp = (n) => formatPrice(n, restaurant);

  const selectTable = (table) => {
    setSelected(table.label);
    setTableId(table.id);
    setOrderType('dinein');
  };

  const sendToKitchen = async () => {
    if (!items.length) return;
    setSubmitError(null);
    setSubmitting(true);
    try {
      const table = tables?.find((tb) => tb.label === selected || String(tb.id) === selected);
      const { orderId, order } = await submitOrderToZad({
        apiClient: api,
        items,
        orderType: 'dinein',
        customer: { name: 'Guest', phone: '1000000000', phoneCode: '20' },
        paymentMethod: { key: 'cash', label: 'Cash' },
        table: table ? { id: table.id } : null,
        storage: sessionStorage,
      });
      if (order) saveGuestOrder(order);
      navigate(`/order-success?order_id=${orderId}&table=${encodeURIComponent(selected)}`);
    } catch (e) {
      setSubmitError(e?.message || 'Failed to send order');
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingTables && loadingMenu) {
    return <LoadingBlock label={t('table.title')} />;
  }

  if (tablesError && menuError) {
    return <ErrorBlock error={tablesError} onRetry={() => { reloadTables(); reloadMenu(); }} />;
  }

  return (
    <>
      <PageHeader eyebrow={t('table.eyebrow')} title={t('table.title')} subtitle={t('table.subtitle')} />
      <section className="mx-auto max-w-7xl px-4 py-12 md:px-8">
        {!selected ? (
          <div className="border border-coal-700 bg-coal-900/60 p-8">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-2xl text-cream-100">{t('table.chooseTable')}</h2>
              <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest2">
                <span className="flex items-center gap-2 text-cream-100/70"><span className="h-2 w-2 bg-gold-400" />{t('table.available')}</span>
                <span className="flex items-center gap-2 text-cream-500"><span className="h-2 w-2 bg-coal-700" />{t('table.occupied')}</span>
              </div>
            </div>
            {loadingTables ? (
              <LoadingBlock />
            ) : (
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
                {(tables || []).map((tb) => {
                  const occupied = tb.status === 'occupied';
                  return (
                    <button key={tb.id} disabled={occupied} onClick={() => selectTable(tb)} className={`flex flex-col items-center border p-5 transition ${occupied ? 'border-coal-700 bg-coal-800/40 text-cream-500 cursor-not-allowed' : 'border-coal-700 text-cream-100 hover:border-gold-400 hover:bg-gold-400/5'}`}>
                      <Icon d={Icons.table} className="h-6 w-6" />
                      <div className="mt-3 font-display text-xl">{tb.label}</div>
                      <div className="text-[10px] uppercase tracking-widest2 text-gold-400 mt-1">{tb.seats} {t('table.seats')}</div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border border-gold-400/40 bg-coal-900 p-5">
              <div className="flex items-center gap-4">
                <Icon d={Icons.table} className="h-6 w-6 text-gold-400" />
                <div>
                  <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{t('table.orderingFor')}</div>
                  <div className="font-display text-2xl text-cream-100">{t('table.tableNum')} {selected}</div>
                </div>
              </div>
              <button onClick={() => { setSelected(null); setTableId(null); }} className="btn-outline-gold !py-2">{t('table.changeTable')}</button>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              <button onClick={() => setActiveCat('all')} className={`border px-3 py-1.5 text-[10px] uppercase tracking-widest2 ${activeCat === 'all' ? 'border-gold-400 bg-gold-400 text-coal-900' : 'border-coal-700 text-cream-100'}`}>{t('home.allItems')}</button>
              {(categories || []).map((c) => (
                <button key={c.id} onClick={() => setActiveCat(c.id)} className={`border px-3 py-1.5 text-[10px] uppercase tracking-widest2 ${activeCat === c.id ? 'border-gold-400 bg-gold-400 text-coal-900' : 'border-coal-700 text-cream-100'}`}>
                  {c.name}
                </button>
              ))}
            </div>

            {loadingMenu ? (
              <LoadingBlock />
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {visible.map((m) => <MenuItemCard key={m.id} item={m} onOpen={setOpenItem} />)}
              </div>
            )}

            {itemCount > 0 && (
              <div className="sticky bottom-4 z-30 mt-10 flex items-center justify-between gap-4 border border-gold-400/40 bg-coal-950/95 p-4 backdrop-blur shadow-deep">
                <div>
                  <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{itemCount} {t('common.items')} · {t('table.tableNum')} {selected}</div>
                  <div className="font-display text-2xl text-cream-100">{fp(subtotal)}</div>
                  {submitError && <div className="text-xs text-red-300 mt-1">{submitError}</div>}
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setDrawerOpen(true)} className="btn-outline-gold">{t('table.review')}</button>
                  <button onClick={sendToKitchen} disabled={submitting} className="btn-gold disabled:opacity-50">
                    {submitting ? 'Sending…' : t('table.sendToKitchen')}
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </section>
      {openItem && <ItemModal item={openItem} onClose={() => setOpenItem(null)} />}
    </>
  );
}
