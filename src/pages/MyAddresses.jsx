import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useAddresses, api } from '../api/hooks.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function MyAddresses() {
  const { t, lang } = useT();
  const { data: apiAddresses, loading, error, reload } = useAddresses();
  const [addresses, setAddresses] = useState([]);
  useEffect(() => { setAddresses(Array.isArray(apiAddresses) ? apiAddresses : []); }, [apiAddresses]);

  const remove = (id) => setAddresses((a) => (Array.isArray(a) ? a.filter((x) => x.id !== id) : []));
  const setDefault = (id) => setAddresses((a) => (Array.isArray(a) ? a.map((x) => ({ ...x, isDefault: x.id === id })) : []));
  const save = (data) => {
    if (editing) setAddresses((a) => (Array.isArray(a) ? a.map((x) => (x.id === editing.id ? { ...x, ...data } : x)) : []));
    else setAddresses((a) => [...(Array.isArray(a) ? a : []), { id: `a${Date.now()}`, isDefault: (Array.isArray(a) ? a.length : 0) === 0, ...data }]);
    setEditing(null); setShowForm(false);
  };

  return (
    <>
      <PageHeader eyebrow={t('addresses.eyebrow')} title={t('addresses.title')} subtitle={t('addresses.subtitle')} />
      <section className="mx-auto max-w-5xl px-4 py-12 md:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl text-cream-100">{t('addresses.saved')}</h2>
          <button onClick={() => { setEditing(null); setShowForm(true); }} className="btn-gold !py-2.5">
            <Icon d={Icons.plus} className="h-3.5 w-3.5" />{t('addresses.newAddress')}
          </button>
        </div>

        {(Array.isArray(addresses) ? addresses : []).length === 0 ? (
          <div className="border border-coal-700 p-12 text-center text-cream-500">{t('addresses.none')}</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {(Array.isArray(addresses) ? addresses : []).map((a) => (
              <div key={a.id} className={`relative border p-6 ${a.isDefault ? 'border-gold-400/60' : 'border-coal-700'} bg-coal-900/60`}>
                {a.isDefault && <span className="chip absolute end-4 top-4">{t('addresses.default')}</span>}
                <div className="flex items-start gap-4">
                  <Icon d={Icons.pin} className="h-5 w-5 text-gold-400 flex-shrink-0 mt-1" />
                  <div>
                    <div className="font-display text-lg text-cream-100">{a.label}</div>
                    <div className="mt-1 text-sm text-cream-100/80">{a.line1}</div>
                    <div className="text-sm text-cream-500">{a.city} · {a.zip}</div>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {!a.isDefault && <button onClick={() => setDefault(a.id)} className="btn-outline-gold !py-1.5 !text-[10px]">{t('addresses.setDefault')}</button>}
                  <button onClick={() => { setEditing(a); setShowForm(true); }} className="btn-outline-gold !py-1.5 !text-[10px]">{t('common.edit')}</button>
                  <button onClick={() => remove(a.id)} className="btn-ghost !py-1.5 !text-[10px] hover:!text-red-400">{t('common.remove')}</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {showForm && <AddressForm initial={editing} onClose={() => { setShowForm(false); setEditing(null); }} onSave={save} t={t} />}
    </>
  );
}

function AddressForm({ initial, onClose, onSave, t }) {
  const [form, setForm] = useState(initial || { label: '', line1: '', city: '', zip: '' });
  const submit = (e) => { e.preventDefault(); onSave(form); };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-coal-950/85 backdrop-blur-sm" onClick={onClose} />
      <form onSubmit={submit} className="relative w-full max-w-lg overflow-hidden border border-coal-700 bg-coal-900 shadow-deep">
        <div className="flex items-center justify-between border-b border-coal-700 px-6 py-4">
          <div className="font-display text-xl text-cream-100">{initial ? t('addresses.editAddress') : t('addresses.newAddress')}</div>
          <button type="button" onClick={onClose} className="text-cream-500 hover:text-gold-300"><Icon d={Icons.close} className="h-4 w-4" /></button>
        </div>
        <div className="space-y-4 p-6">
          <div><label className="label">{t('addresses.label')}</label><input required value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="input" placeholder={t('addresses.labelPlaceholder')} /></div>
          <div><label className="label">{t('addresses.street')}</label><input required value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} className="input" placeholder={t('addresses.streetPlaceholder')} /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div><label className="label">{t('addresses.city')}</label><input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="input" /></div>
            <div><label className="label">{t('addresses.zip')}</label><input required value={form.zip} onChange={(e) => setForm({ ...form, zip: e.target.value })} className="input" /></div>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-coal-700 bg-coal-950 px-6 py-4">
          <button type="button" onClick={onClose} className="btn-outline-gold">{t('common.cancel')}</button>
          <button type="submit" className="btn-gold">{t('addresses.saveAddress')}</button>
        </div>
      </form>
    </div>
  );
}
