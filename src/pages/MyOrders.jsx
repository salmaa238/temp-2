import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useOrders, useRestaurant } from '../api/hooks.js';
import { getGuestOrder, getGuestOrderIds } from '../api/orderStorage.js';
import { normalizeOrder } from '../api/normalizers.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';
import { formatPrice } from '../api/format.js';

export default function MyOrders() {
  const { t } = useT();
  const { data: apiOrders, loading, error, reload } = useOrders({ pollMs: 30000 });
  const { data: restaurant } = useRestaurant();
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState('all');

  const orders = useMemo(() => {
    const fromApi = Array.isArray(apiOrders) ? apiOrders : [];
    const guestIds = getGuestOrderIds();
    const guestOrders = guestIds
      .map((id) => getGuestOrder(id))
      .filter(Boolean)
      .map((o) => normalizeOrder(o, t))
      .filter(Boolean);
    const merged = [...fromApi];
    guestOrders.forEach((go) => {
      if (!merged.some((o) => String(o.rawId) === String(go.rawId) || o.id === go.id)) {
        merged.unshift(go);
      }
    });
    return merged;
  }, [apiOrders, t]);

  const filtered = filter === 'all'
    ? orders
    : orders.filter((o) => (filter === 'delivered' ? !o.isCancelled && o.effectiveStatus === 'delivered' : o.isCancelled));

  const fp = (n) => formatPrice(n, restaurant);

  return (
    <>
      <PageHeader eyebrow={t('orders.eyebrow')} title={t('orders.title')} subtitle={t('orders.subtitle')} />
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        {loading && orders.length === 0 ? (
          <LoadingBlock />
        ) : error && orders.length === 0 ? (
          <ErrorBlock error={error} onRetry={reload} />
        ) : (
          <>
            <div className="mb-6 flex flex-wrap gap-2">
              {[
                { id: 'all', label: t('orders.all') },
                { id: 'delivered', label: t('orders.delivered') },
                { id: 'cancelled', label: t('orders.cancelled') },
              ].map((f) => (
                <button key={f.id} onClick={() => setFilter(f.id)} className={`border px-4 py-2 text-[10px] uppercase tracking-widest2 ${filter === f.id ? 'border-gold-400 bg-gold-400 text-coal-900' : 'border-coal-700 text-cream-100 hover:border-coal-500'}`}>
                  {f.label}
                </button>
              ))}
            </div>

            {filtered.length === 0 ? (
              <div className="border border-coal-700 p-12 text-center">
                <Icon d={Icons.bag} className="mx-auto h-8 w-8 text-gold-400" />
                <div className="mt-4 font-display text-2xl text-cream-100">{t('orders.noneTitle')}</div>
                <p className="mt-2 text-sm text-cream-500">{t('orders.noneSub')}</p>
              </div>
            ) : (
              <ul className="space-y-3">
                {filtered.map((o) => {
                  const open = expanded === o.id;
                  return (
                    <li key={o.id} className="border border-coal-700 bg-coal-900/60">
                      <button onClick={() => setExpanded(open ? null : o.id)} className="flex w-full flex-wrap items-center justify-between gap-4 p-6 text-start hover:bg-coal-800/40">
                        <div className="flex items-center gap-4">
                          <Icon d={o.type === 'delivery' ? Icons.truck : Icons.store} className="h-5 w-5 text-gold-400" />
                          <div>
                            <div className="font-display text-lg text-cream-100">{o.id}</div>
                            <div className="text-xs text-cream-500">{o.date} · {o.typeLabel || o.type}</div>
                          </div>
                        </div>
                        <div className="flex items-center gap-5">
                          <span className={`chip ${o.isCancelled ? '!border-red-500/40 !text-red-300' : ''}`}>{o.status}</span>
                          <div className="text-end">
                            <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{t('common.total')}</div>
                            <div className="font-display text-xl text-gold-300">{fp(o.total)}</div>
                          </div>
                          <Icon d={Icons.chevronDown} className={`h-5 w-5 text-cream-500 transition ${open ? 'rotate-180' : ''}`} />
                        </div>
                      </button>
                      {open && (
                        <div className="border-t border-coal-700 bg-coal-950 p-6">
                          <div className="mb-3 text-[10px] uppercase tracking-widest2 text-gold-400">{t('orders.items')}</div>
                          <ul className="space-y-1.5 text-sm">
                            {(o.items || []).map((it) => (
                              <li key={`${it.name}-${it.qty}`} className="flex items-baseline justify-between gap-3">
                                <span className="text-cream-100">{it.name}{it.qty > 1 && <span className="text-cream-500"> × {it.qty}</span>}</span>
                                <span className="dot-row flex-1 mx-2" />
                                <span className="text-gold-300">{fp(it.price * it.qty)}</span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-5 flex flex-wrap gap-2">
                            <Link to={`/orders/${o.rawId || o.id}/reorder`} className="btn-gold !py-2">{t('orders.reorder')}</Link>
                            <Link to={`/orders/${o.rawId || o.id}/receipt`} className="btn-outline-gold !py-2">{t('orders.viewReceipt')}</Link>
                            {!o.isCancelled && <Link to={`/orders/${o.rawId || o.id}/help`} className="btn-outline-gold !py-2">{t('orders.getHelp')}</Link>}
                          </div>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </>
        )}
      </section>
    </>
  );
}
