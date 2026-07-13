import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons, Monogram } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useOrder, useRestaurant } from '../api/hooks.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';
import { formatPrice } from '../api/format.js';

export default function ViewReceipt() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, lang, isRtl } = useT();
  const { data: restaurant } = useRestaurant();
  const { data: order, loading, error, reload } = useOrder(id);
  const fp = (n) => formatPrice(n, restaurant);

  if (loading && !order) return <LoadingBlock />;
  if (error && !order) return <ErrorBlock error={error} onRetry={reload} />;

  const items = order?.items || [];
  const subtotal = order?.subtotal || items.reduce((s, i) => s + (i.price || 0) * (i.qty || 1), 0);
  const tax = order?.tax || 0;
  const delivery = order?.deliveryFee || 0;
  const total = order?.total || subtotal + tax + delivery;

  return (
    <>
      <PageHeader eyebrow={t('receipt.eyebrow')} title={`${t('receipt.title')} ${order?.id || id}`} subtitle={`${t('receipt.placedOn')} ${order?.date || ''} · ${order?.typeLabel || order?.type || ''}`}>
        <button onClick={() => navigate(-1)} className="btn-outline-gold !py-2"><Icon d={isRtl ? Icons.chevronRight : Icons.chevronLeft} className="h-3.5 w-3.5" />{t('common.back')}</button>
      </PageHeader>

      <section className="mx-auto max-w-3xl px-4 py-12 md:px-8">
        <div className="border border-coal-700 bg-coal-950 print:bg-white print:text-coal-900">
          <div className="border-b border-dashed border-coal-700 p-8 text-center md:p-10">
            <span className="text-gold-400 print:text-coal-900"><Monogram className="mx-auto h-12 w-12" /></span>
            <div className="mt-4 font-display text-2xl text-cream-100">{restaurant?.name || ''}</div>
            <div className="mt-1 text-xs text-cream-500">{restaurant?.address || ''}</div>
            <div className="text-xs text-cream-500">{restaurant?.phone || ''} · {restaurant?.email || ''}</div>
          </div>

          <div className="p-8 md:p-10">
            <div className="grid gap-5 sm:grid-cols-2">
              <Row label={t('receipt.orderId')} value={order?.id || id} />
              <Row label={t('receipt.date')} value={order?.date || ''} />
              <Row label={t('receipt.type')} value={order?.typeLabel || order?.type || ''} />
              <Row label={t('receipt.status')} value={<span className={`chip ${order?.isCancelled ? '!border-red-500/40 !text-red-300' : ''}`}>{order?.status || ''}</span>} />
            </div>

            <div className="my-8 h-px bg-coal-700" />

            <div className="mb-4 text-[10px] uppercase tracking-widest2 text-gold-400">{t('receipt.items')}</div>
            <ul className="space-y-3 text-sm">
              {items.map((it) => (
                <li key={`${it.name}-${it.qty}`} className="flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-display text-base text-cream-100">{it.name}</div>
                    <div className="text-[10px] uppercase tracking-widest2 text-cream-500">{fp(it.price)} × {it.qty}</div>
                  </div>
                  <span className="dot-row flex-1 mx-2" />
                  <div className="whitespace-nowrap font-display text-base text-gold-300">{fp(it.price * it.qty)}</div>
                </li>
              ))}
            </ul>

            <div className="my-8 h-px bg-coal-700" />

            <div className="space-y-1.5 text-sm">
              <Line label={t('common.subtotal')} value={fp(subtotal)} />
              {delivery > 0 && <Line label={t('receipt.deliveryFee')} value={fp(delivery)} />}
              {tax > 0 && <Line label={t('common.tax')} value={fp(tax)} />}
              <div className="mt-3 flex justify-between border-t border-coal-700 pt-3">
                <span className="text-[10px] uppercase tracking-widest2 text-gold-400">{t('common.total')}</span>
                <span className="font-display text-2xl text-gold-300">{fp(total)}</span>
              </div>
            </div>

            <div className="mt-10 text-center text-xs text-cream-500">{t('receipt.thanksDining')} {new Date().toLocaleString(lang)}</div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 print:hidden">
          <button onClick={() => window.print()} className="btn-gold">{t('receipt.print')}</button>
          <Link to={`/orders/${id}/reorder`} className="btn-ghost">{t('receipt.reorderThese')}</Link>
        </div>
      </section>
    </>
  );
}

function Row({ label, value }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{label}</div>
      <div className="mt-1 font-display text-base text-cream-100">{value}</div>
    </div>
  );
}

function Line({ label, value }) {
  return (
    <div className="flex justify-between text-sm text-cream-100/80">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
