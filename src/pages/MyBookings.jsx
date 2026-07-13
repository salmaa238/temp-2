import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useBookings } from '../api/hooks.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function MyBookings() {
  const { t, lang } = useT();
  const { data: bookings, loading, error, reload } = useBookings();
  const [tab, setTab] = useState('upcoming');
  const today = new Date().toISOString().slice(0, 10);

  const upcoming = (bookings || []).filter((b) => b.date >= today && b.status !== t('bookings.cancelled'));
  const past = (bookings || []).filter((b) => b.date < today || b.status === t('bookings.cancelled'));
  const list = tab === 'upcoming' ? upcoming : past;

  return (
    <>
      <PageHeader eyebrow={t('bookings.eyebrow')} title={t('bookings.title')} subtitle={t('bookings.subtitle')}>
        <Link to="/book-table" className="btn-gold"><Icon d={Icons.plus} className="h-3.5 w-3.5" />{t('bookings.newReservation')}</Link>
      </PageHeader>
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        {loading && !(bookings || []).length ? (
          <LoadingBlock />
        ) : error && !(bookings || []).length ? (
          <ErrorBlock error={error} onRetry={reload} />
        ) : (
        <>
        <div className="mb-6 inline-flex border border-coal-700 p-1">
          {[
            { id: 'upcoming', label: `${t('bookings.upcoming')} (${upcoming.length})` },
            { id: 'past', label: `${t('bookings.past')} (${past.length})` },
          ].map((tb) => (
            <button key={tb.id} onClick={() => setTab(tb.id)} className={`px-4 py-2 text-[10px] font-semibold uppercase tracking-widest2 transition ${tab === tb.id ? 'bg-gold-400 text-coal-900' : 'text-cream-100 hover:text-gold-300'}`}>
              {tb.label}
            </button>
          ))}
        </div>

        {list.length === 0 ? (
          <div className="border border-coal-700 p-12 text-center">
            <Icon d={Icons.calendar} className="mx-auto h-8 w-8 text-gold-400" />
            <div className="mt-4 font-display text-2xl text-cream-100">{t('bookings.nothingHere')}</div>
            <p className="mt-2 text-sm text-cream-500">{tab === 'upcoming' ? t('bookings.noUpcoming') : t('bookings.noPast')}</p>
            <Link to="/book-table" className="btn-gold mt-6 inline-flex">{t('bookings.newReservation')}</Link>
          </div>
        ) : (
          <ul className="grid gap-4 md:grid-cols-2">
            {list.map((b) => (
              <li key={b.id} className="border border-coal-700 bg-coal-900/60 p-6">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-4">
                    <div className="grid h-14 w-14 flex-col items-center justify-center border border-gold-400/40 text-center">
                      <div className="text-[9px] uppercase tracking-widest2 text-gold-400 leading-none">{new Date(b.date).toLocaleString(lang, { month: 'short' })}</div>
                      <div className="mt-1 font-display text-xl text-cream-100 leading-none">{new Date(b.date).getDate()}</div>
                    </div>
                    <div>
                      <div className="font-display text-lg text-cream-100">{b.id}</div>
                      <div className="text-xs text-cream-500">{b.time} · {b.party} {t('book.guests')}</div>
                    </div>
                  </div>
                  <span className={`chip ${b.status === t('bookings.cancelled') ? '!border-red-500/40 !text-red-300' : ''}`}>{b.status}</span>
                </div>
                {b.notes && <div className="mt-4 border-t border-coal-700 pt-3 text-sm italic text-cream-100/70">"{b.notes}"</div>}
                <div className="mt-5 flex flex-wrap gap-2">
                  {b.status === t('bookings.confirmed') && (
                    <>
                      <button className="btn-outline-gold !py-1.5 !text-[10px]">{t('bookings.modify')}</button>
                      <button className="btn-ghost !py-1.5 !text-[10px] hover:!text-red-400">{t('common.cancel')}</button>
                    </>
                  )}
                  {b.status === t('bookings.completed') && (
                    <Link to="/book-table" className="btn-outline-gold !py-1.5 !text-[10px]">{t('bookings.bookAgain')}</Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
        </>
        )}
      </section>
    </>
  );
}
