import { useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function Profile() {
  const { t } = useT();
  const [form, setForm] = useState({ firstName: 'James', lastName: 'Whitcomb', email: 'james@example.co.uk', phone: '+44 7700 900123', birthday: '1985-11-04' });
  const [prefs, setPrefs] = useState({ promo: true, sms: false, receipts: true });
  const [saved, setSaved] = useState(false);
  const save = (e) => { e.preventDefault(); setSaved(true); setTimeout(() => setSaved(false), 2500); };

  return (
    <>
      <PageHeader eyebrow={t('profile.eyebrow')} title={t('profile.title')} subtitle={t('profile.subtitle')} />
      <section className="mx-auto max-w-4xl px-4 py-12 md:px-8">
        <div className="grid gap-6 md:grid-cols-[260px_1fr]">
          <div className="border border-coal-700 bg-coal-900/60 p-7 text-center md:sticky md:top-24 md:self-start">
            <div className="mx-auto grid h-24 w-24 place-content-center border border-gold-400/40 bg-coal-950 font-display text-3xl text-gold-300">
              {form.firstName[0]}{form.lastName[0]}
            </div>
            <div className="mt-5 font-display text-xl text-cream-100">{form.firstName} {form.lastName}</div>
            <div className="text-xs text-cream-500">{form.email}</div>
            <button className="btn-outline-gold mt-5 w-full !py-2 !text-[10px]">{t('profile.changePhoto')}</button>
          </div>

          <form onSubmit={save} className="space-y-6">
            <div className="border border-coal-700 bg-coal-900/60 p-7">
              <div className="mb-5 font-display text-xl text-cream-100">{t('profile.personalDetails')}</div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><label className="label">{t('profile.firstName')}</label><input value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} className="input" /></div>
                <div><label className="label">{t('profile.lastName')}</label><input value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} className="input" /></div>
                <div><label className="label">{t('profile.email')}</label><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" /></div>
                <div><label className="label">{t('profile.phone')}</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input" /></div>
                <div className="sm:col-span-2"><label className="label">{t('profile.birthday')}</label><input type="date" value={form.birthday} onChange={(e) => setForm({ ...form, birthday: e.target.value })} className="input" /></div>
              </div>
            </div>

            <div className="border border-coal-700 bg-coal-900/60 p-7">
              <div className="mb-5 font-display text-xl text-cream-100">{t('profile.notifications')}</div>
              <div className="space-y-2">
                {[{ id: 'receipts', label: t('profile.receipts') }, { id: 'sms', label: t('profile.sms') }, { id: 'promo', label: t('profile.promo') }].map((p) => (
                  <label key={p.id} className="flex cursor-pointer items-center justify-between border border-coal-700 px-4 py-3 hover:border-coal-500">
                    <span className="text-sm text-cream-100">{p.label}</span>
                    <button type="button" role="switch" aria-checked={prefs[p.id]} onClick={() => setPrefs({ ...prefs, [p.id]: !prefs[p.id] })} className={`relative h-6 w-11 transition ${prefs[p.id] ? 'bg-gold-400' : 'bg-coal-700'}`}>
                      <span className={`absolute top-0.5 h-5 w-5 bg-coal-950 shadow transition ${prefs[p.id] ? 'start-5' : 'start-0.5'}`} />
                    </button>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className={`chip ${saved ? '' : 'opacity-0'}`}><Icon d={Icons.check} className="h-3 w-3" />{t('profile.saved')}</span>
              <div className="flex gap-2">
                <button type="reset" className="btn-outline-gold">{t('common.reset')}</button>
                <button type="submit" className="btn-gold">{t('common.saveChanges')}</button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
