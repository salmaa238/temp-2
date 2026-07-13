import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Icon, Icons, Monogram } from './Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useRestaurant } from '../api/hooks.js';
import { useState } from 'react';

export default function Footer() {
  const { t, lang } = useT();
  const { data: restaurant } = useRestaurant();
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 3500);
  };

  const cols = [
    { title: t('footer.experience'), links: [
      { to: '/', label: t('nav.menu') },
      { to: '/table', label: t('footer.tableOrdering') },
      { to: '/orders', label: t('footer.myOrders') },
    ]},
    { title: t('footer.visit'), links: [
      { to: '/book-table', label: t('footer.bookTable') },
      { to: '/bookings', label: t('footer.myBookings') },
      { to: '/about', label: t('footer.aboutUs') },
      { to: '/contact', label: t('nav.contact') },
    ]},
    { title: t('footer.company'), links: [
      { to: '/terms', label: t('footer.terms') },
      { to: '/privacy', label: t('footer.privacy') },
      { to: '/refund', label: t('footer.refund') },
      { to: '/shipping', label: t('footer.shipping') },
    ]},
  ];

  return (
    <footer className="border-t border-coal-700 bg-coal-950 text-cream-100">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <span className="text-gold-400"><Monogram className="h-10 w-10" /></span>
              <div>
                <div className="font-display text-xl text-cream-100">{restaurant.name || ''}</div>
                <div className="text-[10px] uppercase tracking-widest2 text-gold-400 mt-1">{restaurant.tagline || ''}</div>
              </div>
            </div>
            <p className="mt-5 text-sm text-cream-100/70 max-w-xs">{t('footer.story')}</p>
            <div className="mt-6 space-y-2 text-xs text-cream-100/70">
              <div className="flex items-center gap-2"><Icon d={Icons.pin} className="h-3.5 w-3.5 text-gold-400" /> {restaurant.address || ''}</div>
              <div className="flex items-center gap-2"><Icon d={Icons.phone} className="h-3.5 w-3.5 text-gold-400" /> {restaurant.phone || ''}</div>
              <div className="flex items-center gap-2"><Icon d={Icons.mail} className="h-3.5 w-3.5 text-gold-400" /> {restaurant.email || ''}</div>
            </div>
          </div>

          {cols.map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest2 text-gold-400">{c.title}</div>
              <ul className="space-y-2 text-sm">
                {c.links.map((l) => (
                  <li key={l.to}><Link to={l.to} className="text-cream-100/80 hover:text-gold-300">{l.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <div className="mb-4 text-[10px] font-semibold uppercase tracking-widest2 text-gold-400">{t('footer.newsletter')}</div>
            <p className="mb-3 text-xs text-cream-100/70">{t('footer.newsletterSub')}</p>
            <form onSubmit={submit} className="space-y-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('footer.emailPlaceholder')}
                className="w-full bg-transparent border border-coal-700 px-3 py-2 text-xs text-cream-100 placeholder:text-cream-500 focus:border-gold-400 focus:outline-none"
              />
              <button type="submit" className="w-full border border-gold-400/60 py-2 text-[10px] font-semibold uppercase tracking-widest2 text-gold-300 hover:bg-gold-400 hover:text-coal-900">
                {done ? '✓' : t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>
      </div>

      <div className="border-t border-coal-700">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-2 px-4 py-5 text-[10px] uppercase tracking-widest2 text-cream-500 md:flex-row md:px-8">
          <div>© {new Date().getFullYear()} {restaurant.name || ''}</div>
          <div>{t('footer.rights')}</div>
        </div>
      </div>
    </footer>
  );
}
