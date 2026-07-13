import { Link, useSearchParams } from 'react-router-dom';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useOrder, useRestaurant } from '../api/hooks.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';
import { formatPrice } from '../api/format.js';

export default function OrderSuccess() {
  const { t } = useT();
  const [params] = useSearchParams();
  const table = params.get('table');
  const orderId = params.get('order_id');
  const { data: restaurant } = useRestaurant();
  const { data: order, loading, error, reload } = useOrder(orderId, { pollMs: 15000 });

  if (loading && !order) return <LoadingBlock label={t('success.trackOrder')} />;
  if (error && !order) return <ErrorBlock error={error} onRetry={reload} />;

  const displayId = order?.id || orderId || '—';
  const statusFlow = order?.statusFlow || [];
  const currentStep = order?.trackerStep || 1;

  const defaultSteps = [
    { id: 1, label: t('success.stages.received'), icon: Icons.check },
    { id: 2, label: t('success.stages.preparing'), icon: Icons.clock },
    { id: 3, label: t('success.stages.enroute'), icon: Icons.truck },
    { id: 4, label: t('success.stages.delivered'), icon: Icons.bag },
  ];

  const steps = statusFlow.length
    ? statusFlow.map((s, i) => ({
        id: i + 1,
        label: s.label,
        done: s.completed,
        current: s.current,
        icon: defaultSteps[Math.min(i, defaultSteps.length - 1)]?.icon || Icons.check,
      }))
    : defaultSteps.map((s) => ({ ...s, done: s.id <= currentStep, current: s.id === currentStep }));

  const fp = (n) => formatPrice(n, restaurant);

  return (
    <section className="bg-coal-900">
      <div className="mx-auto max-w-3xl px-4 py-16 md:px-8 md:py-24">
        <div className="border border-coal-700 bg-coal-950">
          <div className="border-b border-coal-700 p-10 text-center">
            <div className="mx-auto grid h-16 w-16 place-content-center border border-gold-400 text-gold-300">
              <Icon d={Icons.check} className="h-7 w-7" strokeWidth={2} />
            </div>
            <h1 className="mt-6 font-display text-4xl text-cream-100 md:text-5xl">
              {table ? t('success.sentTitle') : t('success.placedTitle')}
            </h1>
            <div className="mx-auto mt-4 h-px w-12 bg-gold-400" />
            <p className="mt-4 text-cream-100/80">
              {t('success.orderNo')} <span className="text-gold-300 font-semibold">{displayId}</span>
              {table && <> {t('success.for')} {t('success.table')} <span className="text-gold-300 font-semibold">{table}</span></>}
            </p>
            {order?.status && (
              <p className="mt-2 text-sm text-gold-300">{order.status}</p>
            )}
          </div>

          <div className="p-8 md:p-10">
            <div className="relative mb-10">
              <div className="absolute inset-x-0 top-5 h-px bg-coal-700">
                <div
                  className="h-full bg-gold-400 transition-all"
                  style={{
                    width: `${Math.max(0, ((steps.filter((s) => s.done).length - 1) / Math.max(steps.length - 1, 1)) * 100)}%`,
                  }}
                />
              </div>
              <div className="relative grid gap-2" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
                {steps.map((s) => {
                  const done = s.done ?? s.id <= currentStep;
                  return (
                    <div key={s.id} className="flex flex-col items-center">
                      <div className={`grid h-10 w-10 place-content-center border ${done ? 'border-gold-400 bg-coal-950 text-gold-300' : 'border-coal-700 bg-coal-950 text-cream-500'}`}>
                        <Icon d={s.icon} className="h-4 w-4" />
                      </div>
                      <div className={`mt-3 text-center text-[10px] uppercase tracking-widest2 ${done ? 'text-gold-300' : 'text-cream-500'}`}>{s.label}</div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Info icon={Icons.clock} title={t('success.estimated')} body={order?.type === 'pickup' ? '15 – 20 min' : '40 – 55 min'} />
              <Info
                icon={table ? Icons.table : Icons.truck}
                title={table ? t('success.table') : t('common.delivery')}
                body={table ? `${t('table.tableNum')} ${table}` : (order?.deliveryAddress || restaurant?.address || '—')}
              />
            </div>

            {order?.total > 0 && (
              <div className="mt-6 border border-coal-700 p-4 text-center">
                <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{t('common.total')}</div>
                <div className="font-display text-3xl text-gold-300">{fp(order.total)}</div>
              </div>
            )}

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/orders" className="btn-gold flex-1 !py-4">{t('success.trackOrder')}</Link>
              <Link to="/" className="btn-outline-gold flex-1 !py-4">{t('success.backToMenu')}</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Info({ icon, title, body }) {
  return (
    <div className="flex items-center gap-3 border border-coal-700 p-4">
      <Icon d={icon} className="h-5 w-5 text-gold-400 flex-shrink-0" />
      <div>
        <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{title}</div>
        <div className="font-display text-base text-cream-100">{body}</div>
      </div>
    </div>
  );
}
