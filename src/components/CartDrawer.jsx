import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { Icon, Icons } from './Icons.jsx';
import { usePaymentMethods, useRestaurant } from '../api/hooks.js';
import { submitOrderToZad } from '../api/orderService.js';
import { api } from '../api/hooks.js';
import { saveGuestOrder } from '../api/orderStorage.js';
import { formatPrice } from '../api/format.js';

export default function CartDrawer() {
  const { drawerOpen, setDrawerOpen, items, subtotal, updateQty, removeItem, clear, orderType, setOrderType, tableId } = useCart();
  const { t, isRtl } = useT();
  const navigate = useNavigate();
  const { data: restaurant } = useRestaurant();
  const { data: paymentMethods, loading: loadingPayments } = usePaymentMethods(orderType, { skip: !drawerOpen || items.length === 0 });

  const [step, setStep] = useState('cart');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [customer, setCustomer] = useState({ name: '', phone: '', phoneCode: '20', email: '', address: '' });
  const [paymentMethod, setPaymentMethod] = useState(null);
  const [note, setNote] = useState('');

  const orderTypes = [
    { id: 'dinein', label: t('cart.dinein'), icon: Icons.table },
    { id: 'pickup', label: t('cart.pickup'), icon: Icons.store },
    { id: 'delivery', label: t('cart.delivery'), icon: Icons.truck },
  ];

  useEffect(() => {
    if (!drawerOpen) {
      setStep('cart');
      setError(null);
      setSubmitting(false);
    }
  }, [drawerOpen]);

  useEffect(() => {
    if (paymentMethods.length && !paymentMethod) {
      setPaymentMethod(paymentMethods[0]);
    }
  }, [paymentMethods, paymentMethod]);

  if (!drawerOpen) return null;

  const deliveryFee = orderType === 'delivery' && subtotal > 0 ? 0 : 0;
  const tax = 0;
  const total = subtotal + deliveryFee + tax;
  const fp = (n) => formatPrice(n, restaurant);

  const startCheckout = () => {
    setError(null);
    setStep('checkout');
  };

  const placeOrder = async () => {
    setError(null);
    setSubmitting(true);
    try {
      const table = tableId ? { id: tableId } : null;
      const { orderId, order } = await submitOrderToZad({
        apiClient: api,
        items,
        orderType,
        customer,
        address: customer.address,
        paymentMethod,
        table,
        note,
        storage: sessionStorage,
      });
      if (order) saveGuestOrder(order);
      clear();
      setDrawerOpen(false);
      const params = new URLSearchParams({ order_id: String(orderId) });
      if (tableId) params.set('table', String(tableId));
      navigate(`/order-success?${params.toString()}`);
    } catch (e) {
      setError(e?.message || 'Failed to place order');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-coal-950/85 backdrop-blur-sm" onClick={() => setDrawerOpen(false)} />
      <aside className={`absolute top-0 flex h-full w-full max-w-md flex-col bg-coal-900 shadow-deep border-coal-700 ${isRtl ? 'start-0 border-e' : 'end-0 border-s'}`}>
        <div className="flex items-center justify-between border-b border-coal-700 px-6 py-5">
          <div>
            <div className="text-[10px] uppercase tracking-widest2 text-gold-400">
              {step === 'checkout' ? t('cart.checkout') : t('cart.title')}
            </div>
            <div className="font-display text-2xl text-cream-100">
              {step === 'checkout' ? fp(total) : `${items.length} ${items.length === 1 ? t('common.item') : t('common.items')}`}
            </div>
          </div>
          <button onClick={() => setDrawerOpen(false)} className="text-cream-100 hover:text-gold-300" aria-label={t('common.close')}>
            <Icon d={Icons.close} />
          </button>
        </div>

        {step === 'cart' && (
          <>
            <div className="border-b border-coal-700 px-6 py-4">
              <div className="label">{t('cart.orderType')}</div>
              <div className="grid grid-cols-3 gap-2">
                {orderTypes.map((ty) => (
                  <button
                    key={ty.id}
                    onClick={() => setOrderType(ty.id)}
                    className={`flex flex-col items-center gap-1 border px-2 py-3 text-[10px] font-semibold uppercase tracking-widest2 transition ${
                      orderType === ty.id ? 'border-gold-400 bg-gold-400/10 text-gold-300' : 'border-coal-700 text-cream-100/70 hover:border-coal-500'
                    }`}
                  >
                    <Icon d={ty.icon} className="h-4 w-4" />
                    {ty.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="grid h-16 w-16 place-content-center border border-coal-700 text-gold-400">
                    <Icon d={Icons.bag} className="h-7 w-7" />
                  </div>
                  <div className="mt-5 font-display text-2xl text-cream-100">{t('cart.empty')}</div>
                  <p className="mt-1 max-w-xs text-sm text-cream-500">{t('cart.emptySub')}</p>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((it) => (
                    <li key={it.key} className="flex gap-4 border border-coal-700 p-3 bg-coal-800/60">
                      <img src={it.image} alt={it.name} className="h-20 w-20 flex-shrink-0 object-cover grayscale" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <div className="truncate font-display text-base text-cream-100">{it.name}</div>
                            {it.variation && <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{it.variation}</div>}
                            {it.modifiers?.length > 0 && <div className="text-xs text-cream-500">+ {it.modifiers.join(', ')}</div>}
                            {it.note && <div className="mt-1 text-xs italic text-cream-500">"{it.note}"</div>}
                          </div>
                          <button onClick={() => removeItem(it.key)} className="text-cream-500 hover:text-gold-300" aria-label={t('common.remove')}>
                            <Icon d={Icons.trash} className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-coal-700">
                            <button onClick={() => updateQty(it.key, -1)} className="grid h-7 w-7 place-content-center text-cream-100 hover:bg-coal-700">
                              <Icon d={Icons.minus} className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-sm font-medium">{it.qty}</span>
                            <button onClick={() => updateQty(it.key, 1)} className="grid h-7 w-7 place-content-center text-cream-100 hover:bg-coal-700">
                              <Icon d={Icons.plus} className="h-3 w-3" />
                            </button>
                          </div>
                          <div className="font-display text-lg text-gold-300">{fp(it.unitPrice * it.qty)}</div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-coal-700 bg-coal-950 px-6 py-5">
                <div className="space-y-2 text-sm">
                  <Row label={t('common.subtotal')} value={fp(subtotal)} />
                  {deliveryFee > 0 && <Row label={t('common.delivery')} value={fp(deliveryFee)} />}
                  {tax > 0 && <Row label={t('common.tax')} value={fp(tax)} />}
                  <div className="mt-3 flex items-center justify-between border-t border-coal-700 pt-3">
                    <span className="text-[11px] uppercase tracking-widest2 text-gold-400">{t('common.total')}</span>
                    <span className="font-display text-3xl text-gold-300">{fp(total)}</span>
                  </div>
                </div>
                <button onClick={startCheckout} className="btn-gold mt-5 w-full">{t('cart.checkout')}</button>
              </div>
            )}
          </>
        )}

        {step === 'checkout' && (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              <button type="button" onClick={() => setStep('cart')} className="text-xs uppercase tracking-widest2 text-gold-300 hover:underline">
                ← {t('common.back')}
              </button>

              <div>
                <label className="label">{t('book.yourName')}</label>
                <input required value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} className="input" />
              </div>
              <div className="grid grid-cols-[80px_1fr] gap-2">
                <div>
                  <label className="label">{t('book.phone')}</label>
                  <input value={customer.phoneCode} onChange={(e) => setCustomer({ ...customer, phoneCode: e.target.value })} className="input" placeholder="20" />
                </div>
                <div>
                  <label className="label">&nbsp;</label>
                  <input required type="tel" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} className="input" />
                </div>
              </div>
              {orderType === 'delivery' && (
                <div>
                  <label className="label">{t('common.delivery')}</label>
                  <textarea required value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} className="input min-h-[72px] resize-none" />
                </div>
              )}
              <div>
                <label className="label">{t('item.instructions')}</label>
                <textarea value={note} onChange={(e) => setNote(e.target.value)} className="input min-h-[60px] resize-none" />
              </div>

              <div>
                <label className="label">{t('receipt.payment')}</label>
                {loadingPayments ? (
                  <div className="text-sm text-cream-500">Loading payment methods…</div>
                ) : paymentMethods.length === 0 ? (
                  <div className="text-sm text-cream-500">No payment methods available</div>
                ) : (
                  <div className="space-y-2">
                    {paymentMethods.map((pm) => (
                      <label key={pm.key} className={`flex cursor-pointer items-center justify-between border px-4 py-3 ${paymentMethod?.key === pm.key ? 'border-gold-400 bg-gold-400/10' : 'border-coal-700'}`}>
                        <span className="flex items-center gap-3">
                          <input type="radio" name="payment" checked={paymentMethod?.key === pm.key} onChange={() => setPaymentMethod(pm)} className="accent-gold-400" />
                          <span className="text-sm text-cream-100">{pm.label}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {error && <div className="border border-red-500/40 bg-red-950/30 p-3 text-sm text-red-200">{error}</div>}
            </div>

            <div className="border-t border-coal-700 bg-coal-950 px-6 py-5">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-widest2 text-gold-400">{t('common.total')}</span>
                <span className="font-display text-3xl text-gold-300">{fp(total)}</span>
              </div>
              <button onClick={placeOrder} disabled={submitting || !customer.name.trim() || !customer.phone.trim() || !paymentMethod} className="btn-gold w-full disabled:opacity-50">
                {submitting ? 'Placing order…' : t('cart.checkout')}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between text-cream-100/80">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}
