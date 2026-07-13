import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useOrder, useRestaurant, api } from '../api/hooks.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';
import { formatPrice } from '../api/format.js';

export default function GetHelp() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t, isRtl } = useT();
  const { data: restaurant } = useRestaurant();
  const { data: order, loading, error, reload } = useOrder(id);
  const fp = (n) => formatPrice(n, restaurant);

  const issueTypes = [
    { id: 'missing', icon: Icons.bag, title: t('help.missing'), body: t('help.missingBody') },
    { id: 'wrong', icon: Icons.close, title: t('help.wrong'), body: t('help.wrongBody') },
    { id: 'quality', icon: Icons.star, title: t('help.quality'), body: t('help.qualityBody') },
    { id: 'late', icon: Icons.clock, title: t('help.late'), body: t('help.lateBody') },
    { id: 'billing', icon: Icons.user, title: t('help.billing'), body: t('help.billingBody') },
    { id: 'other', icon: Icons.bell, title: t('help.other'), body: t('help.otherBody') },
  ];

  const [issue, setIssue] = useState(null);
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState('');
  const [photos, setPhotos] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const toggleItem = (n) => setItems((s) => s.includes(n) ? s.filter((x) => x !== n) : [...s, n]);
  const onPhotos = (e) => {
    const files = Array.from(e.target.files || []).slice(0, 4);
    setPhotos(files.map((f) => ({ name: f.name, url: URL.createObjectURL(f) })));
  };
  const submit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitting(true);
    try {
      const subject = issueTypes.find((ty) => ty.id === issue)?.title || 'Order help';
      await api.orderHelp(id, { subject, message });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err?.message || 'Failed to submit');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading && !order) return <LoadingBlock />;
  if (error && !order) return <ErrorBlock error={error} onRetry={reload} />;

  const orderData = order || { id, date: '', type: '', total: 0, items: [] };

  if (submitted) {
    return (
      <section className="bg-coal-900">
        <div className="mx-auto max-w-xl px-4 py-24 md:px-8">
          <div className="border border-gold-400/40 bg-coal-950 p-10 text-center">
            <div className="mx-auto grid h-16 w-16 place-content-center border border-gold-400 text-gold-300"><Icon d={Icons.check} className="h-7 w-7" strokeWidth={2} /></div>
            <h1 className="mt-6 font-display text-3xl text-cream-100">{t('help.gotIt')}</h1>
            <div className="mx-auto mt-4 h-px w-12 bg-gold-400" />
            <p className="mt-4 text-sm text-cream-100/80">
              {t('help.ticketIn')} <span className="text-gold-300 font-semibold">#{id}</span> {t('help.forOrder')} <span className="text-gold-300 font-semibold">{orderData.id}</span> {t('help.isQueued')} <span className="text-gold-300 font-semibold">{t('help.hour')}</span>.
            </p>
            <div className="mt-7 flex flex-col gap-2 sm:flex-row">
              <Link to="/orders" className="btn-outline-gold flex-1 !py-3">{t('help.backOrders')}</Link>
              <Link to="/" className="btn-gold flex-1 !py-3">{t('help.orderElse')}</Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const needsItems = issue === 'missing' || issue === 'wrong' || issue === 'quality';

  return (
    <>
      <PageHeader eyebrow={`${t('help.orderPrefix')} ${orderData.id}`} title={t('help.title')} subtitle={t('help.subtitle')}>
        <button onClick={() => navigate(-1)} className="btn-outline-gold !py-2"><Icon d={isRtl ? Icons.chevronRight : Icons.chevronLeft} className="h-3.5 w-3.5" />{t('common.back')}</button>
      </PageHeader>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
          <form onSubmit={submit} className="space-y-6">
            <div className="border border-coal-700 bg-coal-900/60 p-7">
              <div className="mb-5 font-display text-xl text-cream-100">{t('help.step1')}</div>
              <div className="grid gap-3 sm:grid-cols-2">
                {issueTypes.map((ty) => (
                  <button key={ty.id} type="button" onClick={() => setIssue(ty.id)} className={`flex items-start gap-3 border p-4 text-start transition ${issue === ty.id ? 'border-gold-400 bg-gold-400/10' : 'border-coal-700 hover:border-coal-500'}`}>
                    <Icon d={ty.icon} className={`h-5 w-5 flex-shrink-0 mt-0.5 ${issue === ty.id ? 'text-gold-300' : 'text-cream-500'}`} />
                    <div>
                      <div className={`font-display text-base ${issue === ty.id ? 'text-cream-100' : 'text-cream-100'}`}>{ty.title}</div>
                      <div className="text-xs text-cream-500 mt-0.5">{ty.body}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {issue && (
              <>
                {needsItems && (
                  <div className="border border-coal-700 bg-coal-900/60 p-7">
                    <div className="mb-3 font-display text-xl text-cream-100">{t('help.step2items')}</div>
                    <div className="space-y-2">
                      {(orderData.items || []).map((it) => (
                        <label key={it.name} className="flex cursor-pointer items-center justify-between border border-coal-700 px-4 py-3 hover:border-coal-500">
                          <span className="flex items-center gap-3">
                            <input type="checkbox" checked={items.includes(it.name)} onChange={() => toggleItem(it.name)} className="h-4 w-4 accent-gold-400" />
                            <span><span className="text-cream-100">{it.name}</span><span className="ms-2 text-xs text-cream-500">× {it.qty}</span></span>
                          </span>
                          <span className="text-sm text-gold-300">{fp((it.price || 0) * (it.qty || 1))}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}

                <div className="border border-coal-700 bg-coal-900/60 p-7">
                  <div className="mb-3 font-display text-xl text-cream-100">{needsItems ? t('help.step3msg') : t('help.step2msg')}</div>
                  <textarea required value={message} onChange={(e) => setMessage(e.target.value)} className="input min-h-[140px] resize-none" placeholder={t('help.messagePlaceholder')} />
                  <div className="mt-5">
                    <div className="label">{t('help.addPhotos')}</div>
                    <label className="flex cursor-pointer items-center justify-center border border-dashed border-coal-700 px-4 py-6 text-center text-sm hover:border-gold-400/60 hover:bg-gold-400/5">
                      <input type="file" accept="image/*" multiple onChange={onPhotos} className="hidden" />
                      <div>
                        <div className="font-display text-base text-cream-100">{t('help.uploadCta')}</div>
                        <div className="text-[10px] uppercase tracking-widest2 text-cream-500 mt-1">{t('help.uploadHint')}</div>
                      </div>
                    </label>
                    {photos.length > 0 && (
                      <div className="mt-3 grid grid-cols-4 gap-2">
                        {photos.map((p) => (
                          <div key={p.name} className="aspect-square overflow-hidden border border-coal-700"><img src={p.url} alt="" className="h-full w-full object-cover" /></div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="mt-5">
                    <div className="label">{t('help.makeRight')}</div>
                    <div className="grid gap-2 sm:grid-cols-3">
                      {[t('help.refund'), t('help.replacement'), t('help.storeCredit')].map((r) => (
                        <label key={r} className="flex cursor-pointer items-center gap-2 border border-coal-700 px-4 py-3 text-sm text-cream-100 hover:border-coal-500">
                          <input type="radio" name="resolution" value={r} className="accent-gold-400" />{r}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-[10px] uppercase tracking-widest2 text-cream-500">{t('help.submitNote')}</div>
                  {submitError && <div className="text-sm text-red-300">{submitError}</div>}
                  <button type="submit" disabled={submitting} className="btn-gold disabled:opacity-50">{submitting ? 'Submitting…' : t('help.submitBtn')}</button>
                </div>
              </>
            )}
          </form>

          <aside className="space-y-4">
            <div className="border border-coal-700 bg-coal-900/60 p-5">
              <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{t('help.recap')}</div>
              <div className="mt-3 font-display text-lg text-cream-100">{orderData.id}</div>
              <div className="text-xs text-cream-500">{orderData.date} · {orderData.typeLabel || orderData.type} · {fp(orderData.total || 0)}</div>
              <ul className="mt-3 space-y-1 border-t border-coal-700 pt-3 text-sm">
                {(Array.isArray(order.items) ? order.items : []).map((it) => (
                  <li key={it.name} className="flex items-baseline justify-between gap-2">
                    <span className="text-cream-100">{it.name}{(it.qty || 1) > 1 && <span className="text-cream-500"> × {it.qty}</span>}</span>
                    <span className="dot-row flex-1 mx-2" />
                    <span className="text-gold-300">{fp((it.price || 0) * (it.qty || 1))}</span>
                  </li>
                ))}
              </ul>
              <Link to={`/orders/${id}/receipt`} className="mt-4 inline-flex items-center gap-1 text-xs uppercase tracking-widest2 text-gold-300 hover:underline">
                {t('help.viewReceipt')}<Icon d={isRtl ? Icons.chevronLeft : Icons.chevronRight} className="h-3 w-3" />
              </Link>
            </div>

            <div className="border border-coal-700 bg-coal-900/60 p-5">
              <div className="mb-3 text-[10px] uppercase tracking-widest2 text-gold-400">{t('help.talkToUs')}</div>
              <div className="space-y-2">
                <ContactRow icon={Icons.phone} title={t('contact.call')} body={restaurant.phone || ''} cta={t('help.callNow')} href={restaurant.phone ? `tel:${restaurant.phone.replace(/[^\d+]/g, '')}` : undefined} />
                <ContactRow icon={Icons.mail} title={t('contact.emailCard')} body={restaurant?.email || ''} cta={t('help.compose')} href={restaurant?.email ? `mailto:${restaurant.email}?subject=Order ${orderData.id}` : undefined} />
                <ContactRow icon={Icons.bell} title={t('help.liveChat')} body={t('help.chatHours')} cta={t('help.startChat')} />
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

function ContactRow({ icon, title, body, cta, href }) {
  const Wrap = href ? 'a' : 'button';
  return (
    <Wrap href={href} type={href ? undefined : 'button'} className="flex w-full items-center gap-3 border border-coal-700 p-3 text-start hover:border-gold-400/60">
      <Icon d={icon} className="h-4 w-4 text-gold-400 flex-shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="text-sm text-cream-100">{title}</div>
        <div className="truncate text-[10px] uppercase tracking-widest2 text-cream-500">{body}</div>
      </div>
      <span className="text-[10px] uppercase tracking-widest2 text-gold-300">{cta}</span>
    </Wrap>
  );
}
