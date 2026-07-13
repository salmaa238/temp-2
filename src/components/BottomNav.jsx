import { NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { Icon, Icons } from './Icons.jsx';

export default function BottomNav() {
  const { itemCount, setDrawerOpen } = useCart();
  const { t } = useT();

  const tabs = [
    { to: '/', label: t('nav.menu'), icon: Icons.store, end: true },
    { to: '/bookings', label: t('nav.bookings'), icon: Icons.calendar },
    { to: '/orders', label: t('nav.orders'), icon: Icons.bag },
    { to: '/profile', label: t('nav.account'), icon: Icons.user },
  ];

  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-40 border-t border-coal-700 bg-coal-950/95 backdrop-blur md:hidden"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      aria-label="Primary"
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {tabs.slice(0, 2).map((tab) => <TabLink key={tab.to} {...tab} />)}

        <button
          onClick={() => setDrawerOpen(true)}
          className="relative -mt-6 flex flex-col items-center justify-end pb-1.5"
          aria-label={t('nav.cart')}
        >
          <span className="relative grid h-14 w-14 place-content-center bg-gold-400 text-coal-900 shadow-deep ring-4 ring-coal-950">
            <Icon d={Icons.bag} className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -end-1 -top-1 grid h-5 min-w-[20px] place-content-center rounded-full bg-coal-900 px-1 text-[10px] font-bold text-gold-300 border border-gold-400">{itemCount}</span>
            )}
          </span>
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-widest2 text-gold-300">{t('nav.cart')}</span>
        </button>

        {tabs.slice(2).map((tab) => <TabLink key={tab.to} {...tab} />)}
      </div>
    </nav>
  );
}

function TabLink({ to, label, icon, end }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center gap-1 py-3 text-[9px] font-semibold uppercase tracking-widest2 transition ${isActive ? 'text-gold-300' : 'text-cream-100/60 hover:text-cream-100'}`
      }
    >
      {({ isActive }) => (
        <>
          <Icon d={icon} className={`h-5 w-5 ${isActive ? 'text-gold-300' : ''}`} />
          {label}
          {isActive && <span className="h-px w-3 bg-gold-400" />}
        </>
      )}
    </NavLink>
  );
}
