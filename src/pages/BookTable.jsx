import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { api } from '../api/hooks.js';

const times = ['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM', '10:00 PM'];

export default function BookTable() {
  const { t } = useT();
  const navigate = useNavigate();
  const [form, setForm] = useState({ date: '', time: '', party: 2, name: '', phone: '', notes: '', occasion: '' });
  const [submitted, setSubmitted] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await api.createBooking({
        date: form.date,
        time: form.time,
        party: form.party,
        name: form.name,
        phone: form.phone.replace(/\D/g, ''),
        phone_code: '20',
        notes: form.notes,
        occasion: form.occasion || undefined,
      });
      setSubmitted(true);
      setTimeout(() => navigate('/bookings'), 1800);
    } catch (err) {
      setError(err?.message || 'Failed to create booking');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="bg-coal-900">
        <div className="mx-auto max-w-md px-4 py-24 md:px-8">
          <div className="border border-gold-400/40 bg-coal-950 p-10 text-center">
            <div className="mx-auto grid h-16 w-16 place-content-center border border-gold-400 text-gold-300"><Icon d={Icons.check} className="h-7 w-7" strokeWidth={2} /></div>
            <h1 className="mt-6 font-display text-3xl text-cream-100">{t('book.requested')}</h1>
            <p className="mt-3 text-sm text-cream-500">{t('book.requestedSub')}</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <PageHeader eyebrow={t('book.eyebrow')} title={t('book.title')} subtitle={t('book.subtitle')} />
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <form onSubmit={submit} className="grid gap-6 md:grid-cols-[1fr_360px]">
          <div className="space-y-6 border border-coal-700 bg-coal-900/60 p-8">
            <div>
              <label className="label">{t('book.partySize')}</label>
              <div className="flex flex-wrap gap-2">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <button key={n} type="button" onClick={() => setForm({ ...form, party: n })}
                    className={`h-11 w-11 border text-sm transition ${form.party === n ? 'border-gold-400 bg-gold-400 text-coal-900 font-display text-lg' : 'border-coal-700 text-cream-100 hover:border-coal-500'}`}>
                    {n}
                  </button>
                ))}
                <button type="button" className="border border-coal-700 px-4 text-[10px] uppercase tracking-widest2 text-cream-100/70 hover:border-coal-500">{t('book.callUs')}</button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">{t('book.date')}</label><input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input" /></div>
              <div>
                <label className="label">{t('book.occasionOptional')}</label>
                <select value={form.occasion} onChange={(e) => setForm({ ...form, occasion: e.target.value })} className="input">
                  <option value="">{t('book.noOccasion')}</option>
                  <option>{t('book.birthday')}</option><option>{t('book.anniversary')}</option><option>{t('book.dateNight')}</option><option>{t('book.business')}</option>
                </select>
              </div>
            </div>

            <div>
              <label className="label">{t('book.time')}</label>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {times.map((tm) => (
                  <button key={tm} type="button" onClick={() => setForm({ ...form, time: tm })}
                    className={`border px-2 py-3 text-xs transition ${form.time === tm ? 'border-gold-400 bg-gold-400/10 text-gold-300' : 'border-coal-700 text-cream-100 hover:border-coal-500'}`}>
                    {tm}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">{t('book.yourName')}</label><input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" /></div>
              <div><label className="label">{t('book.phone')}</label><input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" placeholder="+44 7700 900123" /></div>
            </div>

            <div>
              <label className="label">{t('book.notes')}</label>
              <textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} className="input min-h-[90px] resize-none" placeholder={t('book.notesPlaceholder')} />
            </div>
          </div>

          <aside className="space-y-4">
            <div className="border border-coal-700 bg-coal-900/60 p-6">
              <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{t('book.summary')}</div>
              <div className="mt-4 space-y-3 text-sm">
                <Row icon={Icons.user} label={t('book.party')} value={`${form.party} ${form.party === 1 ? t('book.guest') : t('book.guests')}`} />
                <Row icon={Icons.calendar} label={t('book.date')} value={form.date || '—'} />
                <Row icon={Icons.clock} label={t('book.time')} value={form.time || '—'} />
                {form.occasion && <Row icon={Icons.star} label="" value={form.occasion} />}
              </div>
              <button type="submit" className="btn-gold mt-6 w-full !py-3 disabled:opacity-50" disabled={!form.date || !form.time || submitting}>
                {submitting ? 'Submitting…' : t('book.confirm')}
              </button>
              {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
            </div>
            <div className="border border-coal-700 bg-coal-900/60 p-6">
              <div className="text-[10px] uppercase tracking-widest2 text-gold-400">{t('book.goodToKnow')}</div>
              <ul className="mt-4 space-y-2 text-xs text-cream-100/80">
                <li className="flex gap-2"><Icon d={Icons.check} className="mt-0.5 h-3.5 w-3.5 text-gold-400 flex-shrink-0" /> {t('book.hold15')}</li>
                <li className="flex gap-2"><Icon d={Icons.check} className="mt-0.5 h-3.5 w-3.5 text-gold-400 flex-shrink-0" /> {t('book.cancel4h')}</li>
                <li className="flex gap-2"><Icon d={Icons.check} className="mt-0.5 h-3.5 w-3.5 text-gold-400 flex-shrink-0" /> {t('book.large7')}</li>
              </ul>
            </div>
          </aside>
        </form>
      </section>
    </>
  );
}

function Row({ icon, label, value }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="flex items-center gap-2 text-cream-500"><Icon d={icon} className="h-3.5 w-3.5" />{label}</span>
      <span className="font-display text-base text-cream-100">{value}</span>
    </div>
  );
}
