import { useState } from 'react';
import { Icon, Icons } from './Icons.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { formatPrice } from '../api/format.js';
import { useRestaurant } from '../api/hooks.js';

export default function MenuItemCard({ item, onOpen, variant = 'editorial' }) {
  const { t } = useT();
  const { data: restaurant } = useRestaurant();
  const fp = (n) => formatPrice(n, restaurant);
  if (variant === 'list') {
    return (
      <button onClick={() => onOpen(item)} className="group flex w-full items-start gap-4 border-t border-coal-700 py-5 text-start hover:bg-coal-800/40 transition">
        <div className="relative h-20 w-20 flex-shrink-0 overflow-hidden bg-coal-800">
          <img src={item.image} alt={item.name} className="h-full w-full object-cover grayscale transition group-hover:grayscale-0" loading="lazy" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-baseline gap-3">
            <h3 className="font-display text-lg text-cream-100">{item.name || ''}</h3>
            <span className="dot-row flex-1" />
            <span className="font-display text-lg text-gold-300">{fp(item.price || 0)}</span>
          </div>
          <p className="mt-1 text-sm text-cream-100/70 line-clamp-2">{item.description || ''}</p>
          {(Array.isArray(item.tags) ? item.tags : []).length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(Array.isArray(item.tags) ? item.tags : []).map((tag) => (
                <span key={tag} className="chip">{tag}</span>
              ))}
            </div>
          )}
        </div>
      </button>
    );
  }

  return (
    <article onClick={() => onOpen(item)} className="group cursor-pointer overflow-hidden border border-coal-700 bg-coal-800/40 transition hover:border-gold-400/60">
      <div className="relative aspect-[4/5] overflow-hidden bg-coal-800">
        <img src={item.image} alt={item.name} className="h-full w-full object-cover grayscale transition duration-700 group-hover:grayscale-0 group-hover:scale-105" loading="lazy" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-coal-950 via-coal-950/60 to-transparent" />
        {(Array.isArray(item.tags) ? item.tags : []).length > 0 && (
          <div className="absolute start-3 top-3 flex flex-wrap gap-1.5">
            {(Array.isArray(item.tags) ? item.tags : []).slice(0, 2).map((tag) => (
              <span key={tag} className="chip bg-coal-950/70">{tag}</span>
            ))}
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="flex items-end justify-between gap-3">
            <h3 className="font-display text-xl leading-tight text-cream-100">{item.name || ''}</h3>
            <span className="font-display text-xl text-gold-300">{fp(item.price || 0)}</span>
          </div>
          <p className="mt-1 line-clamp-2 text-xs text-cream-100/70">{item.description || ''}</p>
        </div>
      </div>
      <button
        onClick={(e) => { e.stopPropagation(); onOpen(item); }}
        className="flex w-full items-center justify-center gap-1.5 border-t border-coal-700 py-3 text-[10px] font-semibold uppercase tracking-widest2 text-gold-300 hover:bg-gold-400 hover:text-coal-900"
      >
        <Icon d={Icons.plus} className="h-3 w-3" /> {t('common.addToCart')}
      </button>
    </article>
  );
}

export function ItemModal({ item, onClose }) {
  const { addItem, setDrawerOpen } = useCart();
  const { t } = useT();
  const { data: restaurant } = useRestaurant();
  const fp = (n) => formatPrice(n, restaurant);
  const [variation, setVariation] = useState(item?.variations?.[0] || null);
  const [mods, setMods] = useState([]);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  if (!item) return null;

  const varDelta = variation?.delta ?? 0;
  const selectedMods = item.modifiers?.filter((m) => mods.includes(m.id)) ?? [];
  const modSum = selectedMods.reduce((s, m) => s + m.price, 0);
  const unitPrice = item.price + varDelta + modSum;

  const toggleMod = (id) => setMods((prev) => prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]);

  const add = () => {
    addItem({
      key: `${item.id}|${variation?.id || ''}|${mods.sort().join(',')}|${note}`,
      id: item.id,
      name: item.name,
      image: item.image,
      variation: variation?.name || null,
      variationId: variation?.id || null,
      modifierOptionIds: mods,
      modifiers: selectedMods.map((m) => m.name),
      note,
      unitPrice,
      qty,
    });
    onClose();
    setDrawerOpen(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center">
      <div className="absolute inset-0 bg-coal-950/90 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-2xl overflow-hidden border border-coal-700 bg-coal-900 shadow-deep">
        <button onClick={onClose} className="absolute end-4 top-4 z-10 grid h-9 w-9 place-content-center border border-coal-700 bg-coal-950/80 text-cream-100 hover:border-gold-400 hover:text-gold-300">
          <Icon d={Icons.close} className="h-4 w-4" />
        </button>
        <div className="aspect-[16/9] w-full overflow-hidden bg-coal-800">
          <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
        </div>
        <div className="max-h-[60vh] overflow-y-auto p-6 md:p-8">
          <div className="eyebrow mb-2">{item.tags?.[0] || ''}</div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-display text-3xl text-cream-100">{item.name}</h2>
              <p className="mt-1 text-sm text-cream-100/70">{item.description}</p>
            </div>
            <div className="font-display text-3xl text-gold-300">{fp(item.price)}</div>
          </div>

          {(Array.isArray(item.variations) ? item.variations : []).length > 0 && (
            <div className="mt-6">
              <div className="label">{t('item.chooseDoneness')}</div>
              <div className="flex flex-wrap gap-2">
                {(Array.isArray(item.variations) ? item.variations : []).map((v) => (
                  <button
                    key={v.id}
                    onClick={() => setVariation(v)}
                    className={`border px-4 py-2 text-xs uppercase tracking-widest2 transition ${
                      variation?.id === v.id ? 'border-gold-400 bg-gold-400/10 text-gold-300' : 'border-coal-700 text-cream-100/70 hover:border-coal-500'
                    }`}
                  >
                    {v.name}
                    {v.delta ? <span className="ms-1 text-cream-500">+{fp(v.delta)}</span> : null}
                  </button>
                ))}
              </div>
            </div>
          )}

          {(Array.isArray(item.modifiers) ? item.modifiers : []).length > 0 && (
            <div className="mt-6">
              <div className="label">{t('item.addOns')}</div>
              <div className="space-y-2">
                {(Array.isArray(item.modifiers) ? item.modifiers : []).map((m) => (
                  <label key={m.id} className="flex cursor-pointer items-center justify-between border border-coal-700 px-4 py-3 hover:border-coal-500">
                    <span className="flex items-center gap-3">
                      <input type="checkbox" checked={mods.includes(m.id)} onChange={() => toggleMod(m.id)} className="h-4 w-4 accent-gold-400" />
                      <span className="text-sm">{m.name}</span>
                    </span>
                    <span className="text-sm text-gold-300">{m.price ? `+${fp(m.price)}` : t('common.free')}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            <div className="label">{t('item.instructions')}</div>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} placeholder={t('item.instructionsPlaceholder')} className="input min-h-[80px] resize-none" />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-coal-700 bg-coal-950 p-4 md:p-6">
          <div className="flex items-center border border-coal-700">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid h-10 w-10 place-content-center text-cream-100 hover:bg-coal-700">
              <Icon d={Icons.minus} className="h-4 w-4" />
            </button>
            <span className="w-10 text-center font-display text-lg">{qty}</span>
            <button onClick={() => setQty((q) => q + 1)} className="grid h-10 w-10 place-content-center text-cream-100 hover:bg-coal-700">
              <Icon d={Icons.plus} className="h-4 w-4" />
            </button>
          </div>
          <button onClick={add} className="btn-gold flex-1">
            {t('item.addFor')} {fp((unitPrice || 0) * (qty || 1))}
          </button>
        </div>
      </div>
    </div>
  );
}
