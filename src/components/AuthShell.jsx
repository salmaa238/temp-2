import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Icon, Icons, Monogram } from './Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useRestaurant } from '../api/hooks.js';

export default function AuthShell({ title, subtitle, children, footer }) {
  const { t, lang } = useT();
  const { data: restaurant } = useRestaurant();

  return (
    <section className="relative min-h-[calc(100vh-64px)] overflow-hidden bg-coal-950">
      <div className="absolute inset-0 opacity-30" style={{ backgroundImage: `url(${restaurant.ambientImage || ''})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'grayscale(1) brightness(0.4)' }} />
      <div className="relative mx-auto grid max-w-5xl gap-0 px-4 py-10 md:grid-cols-[1.1fr_1fr] md:px-8 md:py-16">
        <aside className="hidden flex-col justify-between border border-coal-700 bg-coal-900/70 p-8 backdrop-blur md:flex">
          <Link to="/" className="flex items-center gap-3">
            <span className="text-gold-400"><Monogram className="h-10 w-10" /></span>
            <div>
              <div className="font-display text-lg text-cream-100">{restaurant.name || ''}</div>
              <div className="text-[10px] uppercase tracking-widest2 text-gold-400 mt-1">{restaurant.tagline || ''}</div>
            </div>
          </Link>

          <div className="my-10 space-y-5">
            <Bullet icon={Icons.fire} label="Sixty-day dry-aged cuts" />
            <Bullet icon={Icons.calendar} label="A short, opinionated wine list" />
            <Bullet icon={Icons.pin} label="A room lit by candles and fire" />
          </div>

          <div className="space-y-2 border-t border-coal-700 pt-5 text-xs text-cream-100/70">
            <div className="font-medium text-cream-100">{restaurant.address || ''}</div>
            <div className="flex items-center gap-2"><Icon d={Icons.phone} className="h-3.5 w-3.5 text-gold-400" /> {restaurant.phone || ''}</div>
          </div>
        </aside>

        <div className="relative border border-coal-700 bg-coal-900">
          <Link to="/" className="absolute end-4 top-4 z-10 grid h-9 w-9 place-content-center text-cream-500 hover:text-gold-300" aria-label={t('common.close')}>
            <Icon d={Icons.close} className="h-4 w-4" />
          </Link>

          <div className="border-b border-coal-700 px-7 py-7 md:px-8">
            <div className="md:hidden mb-3 flex items-center gap-2">
              <span className="text-gold-400"><Monogram className="h-9 w-9" /></span>
              <div>
                <div className="font-display text-base text-cream-100">{restaurant.name || ''}</div>
                <div className="text-[10px] uppercase tracking-widest2 text-gold-400 mt-0.5">{restaurant.tagline || ''}</div>
              </div>
            </div>
            <h1 className="font-display text-3xl text-cream-100">{title}</h1>
            <p className="mt-2 text-sm text-cream-100/70">{subtitle}</p>
          </div>

          <div className="px-7 py-7 md:px-8">{children}</div>

          {footer && (
            <div className="border-t border-coal-700 bg-coal-950 px-7 py-4 text-center text-xs text-cream-100/80 md:px-8">{footer}</div>
          )}
        </div>
      </div>
    </section>
  );
}

function Bullet({ icon, label }) {
  return (
    <div className="flex items-center gap-3 border-b border-coal-700 pb-3">
      <span className="text-gold-400"><Icon d={icon} className="h-4 w-4" /></span>
      <span className="text-sm text-cream-100/85">{label}</span>
    </div>
  );
}
