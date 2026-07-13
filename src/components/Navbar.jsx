import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useRestaurant } from '../api/hooks.js';
import { Icon, Icons, Monogram } from './Icons.jsx';
import LanguageToggle from './LanguageToggle.jsx';

export default function Navbar() {
  const { itemCount, setDrawerOpen } = useCart();
  const { t, lang } = useT();
  const { data: restaurant } = useRestaurant();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const mainLinks = [
    { to: '/', label: t('nav.menu') },
    { to: '/book-table', label: t('nav.reservations') },
    { to: '/about', label: t('nav.about') },
    { to: '/contact', label: t('nav.contact') },
  ];
  const accountLinks = [
    { to: '/login', label: t('nav.signIn') },
    { to: '/register', label: t('nav.createAccount') },
    { to: '/orders', label: t('nav.myOrders') },
    { to: '/bookings', label: t('nav.myBookings') },
    { to: '/addresses', label: t('nav.addresses') },
    { to: '/profile', label: t('nav.profile') },
    { to: '/logout', label: t('nav.signOut') },
  ];

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-30 border-b border-coal-700/80 bg-coal-900/90 backdrop-blur supports-[backdrop-filter]:bg-coal-900/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 md:px-8 md:py-5">
          <div className="flex items-center gap-3">
            <button className="md:hidden text-cream-100 hover:text-gold-300" onClick={() => setOpen(true)} aria-label={t('nav.open')}>
              <Icon d={Icons.menu} className="h-5 w-5" />
            </button>
            <Link to="/" className="flex items-center gap-3">
              <span className="text-gold-400"><Monogram className="h-9 w-9" /></span>
              <span className="hidden md:block">
                <span className="block font-display text-lg font-medium leading-none tracking-wide text-cream-100">{restaurant.name || ''}</span>
                <span className="block text-[10px] uppercase tracking-widest2 text-gold-400 mt-1">{restaurant.tagline || ''}</span>
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            {mainLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `relative text-[11px] font-semibold uppercase tracking-widest2 transition ${isActive ? 'text-gold-300' : 'text-cream-100 hover:text-gold-300'}`
                }
              >
                {({ isActive }) => (
                  <>
                    {l.label}
                    {isActive && <span className="absolute -bottom-1.5 start-0 end-0 mx-auto h-px w-6 bg-gold-400" />}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageToggle />
            <button
              className="relative hidden md:inline-flex h-9 w-9 items-center justify-center border border-coal-700 text-cream-100 hover:border-gold-400 hover:text-gold-300"
              onClick={() => navigate('/profile')}
              aria-label={t('nav.account')}
            >
              <Icon d={Icons.user} className="h-4 w-4" />
            </button>
            <button
              className="relative inline-flex h-9 items-center gap-1.5 border border-gold-400/60 px-3 text-[10px] font-semibold uppercase tracking-widest2 text-gold-300 hover:bg-gold-400 hover:text-coal-900"
              onClick={() => setDrawerOpen(true)}
              aria-label={t('nav.cart')}
            >
              <Icon d={Icons.bag} className="h-3.5 w-3.5" />
              <span>{t('nav.cart')}</span>
              {itemCount > 0 && (
                <span className="ms-1 inline-grid min-w-[18px] place-content-center bg-gold-400 px-1 text-[10px] font-bold text-coal-900">{itemCount}</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-[100] md:hidden">
          <div className="absolute inset-0 bg-coal-950/85 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside
            className="absolute start-0 top-0 flex h-full w-[88vw] max-w-[340px] flex-col bg-coal-900 shadow-2xl border-e border-coal-700"
            style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)' }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-coal-700 px-5 py-4">
              <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
                <span className="text-gold-400"><Monogram className="h-9 w-9" /></span>
                <div className="min-w-0">
                  <div className="truncate font-display text-base font-medium leading-tight text-cream-100">{restaurant.name || ''}</div>
                  <div className="truncate text-[9px] uppercase tracking-widest2 text-gold-400 mt-0.5">{restaurant.tagline || ''}</div>
                </div>
              </Link>
              <button className="text-cream-100 hover:text-gold-300" onClick={() => setOpen(false)} aria-label={t('common.close')}>
                <Icon d={Icons.close} className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="mb-3 flex items-center justify-between">
                <div className="text-[10px] font-semibold uppercase tracking-widest2 text-gold-400">{t('nav.browse')}</div>
                <LanguageToggle />
              </div>
              <div className="space-y-2">
                {mainLinks.map((l) => (
                  <NavLink
                    key={l.to}
                    to={l.to}
                    end={l.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block border-b border-coal-700 py-3 text-sm uppercase tracking-widest2 font-semibold transition ${isActive ? 'text-gold-300' : 'text-cream-100 hover:text-gold-300'}`
                    }
                  >
                    {l.label}
                  </NavLink>
                ))}
              </div>

              <div className="mt-6 mb-2 text-[10px] font-semibold uppercase tracking-widest2 text-gold-400">{t('nav.account')}</div>
              <div className="space-y-2 pb-4">
                {accountLinks.map((l) => (
                  <NavLink key={l.to} to={l.to} onClick={() => setOpen(false)} className="block py-2 text-sm text-cream-100 hover:text-gold-300">
                    {l.label}
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="border-t border-coal-700 bg-coal-800 px-5 py-3 text-[10px] uppercase tracking-widest2 text-cream-500">
              © {new Date().getFullYear()} {restaurant.name || ''}
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
