import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MenuItemCard, { ItemModal } from '../components/MenuItemCard.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useRestaurant, useCategories, useMenu } from '../api/hooks.js';
import { LoadingBlock, ErrorBlock } from '../components/ApiStatus.jsx';

export default function Home() {
  const { t } = useT();
  const { data: restaurant, loading: loadingRestaurant, error: restaurantError, reload: reloadRestaurant } = useRestaurant();
  const { data: categories, loading: loadingCategories, error: categoriesError, reload: reloadCategories } = useCategories();
  const { data: menuItems, loading: loadingMenu, error: menuError, reload: reloadMenu } = useMenu();
  const featured = useMemo(() => (menuItems || []).slice(0, 3), [menuItems]);
  const [activeCat, setActiveCat] = useState('all');
  const [query, setQuery] = useState('');
  const [openItem, setOpenItem] = useState(null);
  const { setOrderType, orderType } = useCart();
  const navigate = useNavigate();

  const visible = useMemo(() => {
    let list = menuItems || [];
    if (activeCat !== 'all') list = list.filter((m) => m.categoryId === activeCat);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter((m) => m.name.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
    }
    return list;
  }, [activeCat, query, menuItems]);

  const loading = loadingRestaurant || loadingCategories || loadingMenu;
  const error = restaurantError || categoriesError || menuError;

  if (loading && !restaurant && !(menuItems || []).length) {
    return <LoadingBlock label={t('home.viewMenu')} />;
  }

  if (error && !restaurant && !(menuItems || []).length) {
    return <ErrorBlock error={error} onRetry={() => { reloadRestaurant(); reloadCategories(); reloadMenu(); }} />;
  }

  return (
    <>
      <section className="relative overflow-hidden bg-coal-950">
        <div className="absolute inset-0">
          <img src={restaurant?.heroImage || ''} alt="" className="h-full w-full object-cover opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-t from-coal-950 via-coal-950/70 to-coal-950/40" />
          <div className="absolute inset-0 bg-coal-950/30" />
        </div>
        <div className="relative mx-auto max-w-7xl px-4 py-24 md:px-8 md:py-32 text-center">
          <div className="eyebrow mb-4">{restaurant?.name || t('home.eyebrow')}</div>
          <h1 className="mx-auto max-w-3xl font-display text-5xl font-medium leading-[1.05] text-cream-100 md:text-7xl">
            {restaurant?.tagline || t('home.heroTitle')}
          </h1>
          <div className="mx-auto mt-6 h-px w-16 bg-gold-400" />
          <p className="mx-auto mt-6 max-w-xl text-cream-100/80 md:text-lg italic font-display">{t('home.heroSubtitle')}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button onClick={() => navigate('/book-table')} className="btn-gold">{t('home.reserve')}</button>
            <a href="#menu" className="btn-outline-gold">{t('home.viewMenu')}</a>
          </div>

          <div className="mt-10 inline-flex flex-wrap items-center justify-center gap-1 border border-coal-700 bg-coal-900/70 p-1 backdrop-blur">
            {[
              { id: 'dinein', label: t('home.dinein'), icon: Icons.table },
              { id: 'pickup', label: t('home.pickup'), icon: Icons.store },
              { id: 'delivery', label: t('home.delivery'), icon: Icons.truck },
            ].map((ty) => (
              <button
                key={ty.id}
                onClick={() => setOrderType(ty.id)}
                className={`flex items-center gap-2 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest2 transition ${
                  orderType === ty.id ? 'bg-gold-400 text-coal-900' : 'text-cream-100 hover:text-gold-300'
                }`}
              >
                <Icon d={ty.icon} className="h-3.5 w-3.5" />
                {ty.label}
              </button>
            ))}
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-400 to-transparent" />
      </section>

      {featured.length > 0 && (
        <section className="border-b border-coal-700 bg-coal-900 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <div className="text-center">
              <div className="eyebrow mb-2">{t('home.featuredEyebrow')}</div>
              <h2 className="section-title">{t('home.featuredTitle')}</h2>
              <div className="mx-auto mt-5 h-px w-12 bg-gold-400" />
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {featured.map((m) => <MenuItemCard key={m.id} item={m} onOpen={setOpenItem} />)}
            </div>
          </div>
        </section>
      )}

      <section id="menu" className="border-b border-coal-700 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <div className="text-center">
            <div className="eyebrow mb-2">{t('home.menuEyebrow')}</div>
            <h2 className="section-title">{t('home.menuTitle')}</h2>
            <div className="mx-auto mt-5 h-px w-12 bg-gold-400" />
          </div>

          <div className="mt-8 flex flex-col items-center gap-4">
            <div className="relative w-full max-w-md">
              <Icon d={Icons.search} className="absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-cream-500" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('home.searchPlaceholder')} className="input ps-10" />
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <button onClick={() => setActiveCat('all')} className={`border px-3 py-1.5 text-[10px] uppercase tracking-widest2 transition ${activeCat === 'all' ? 'border-gold-400 bg-gold-400 text-coal-900' : 'border-coal-700 text-cream-100 hover:border-coal-500'}`}>
                {t('home.allItems')}
              </button>
              {(categories || []).map((c) => (
                <button key={c.id} onClick={() => setActiveCat(c.id)} className={`border px-3 py-1.5 text-[10px] uppercase tracking-widest2 transition ${activeCat === c.id ? 'border-gold-400 bg-gold-400 text-coal-900' : 'border-coal-700 text-cream-100 hover:border-coal-500'}`}>
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10">
            {loadingMenu && !(menuItems || []).length ? (
              <LoadingBlock />
            ) : menuError && !(menuItems || []).length ? (
              <ErrorBlock error={menuError} onRetry={reloadMenu} />
            ) : visible.length === 0 ? (
              <div className="border border-dashed border-coal-700 py-16 text-center text-cream-500">{t('home.noMatch')}</div>
            ) : (
              <ul>
                {visible.map((m) => <li key={m.id}><MenuItemCard item={m} onOpen={setOpenItem} variant="list" /></li>)}
                <li className="border-t border-coal-700" />
              </ul>
            )}
          </div>
        </div>
      </section>

      <section className="bg-coal-900 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 md:grid-cols-2 md:px-8">
          <div>
            <div className="eyebrow mb-2">{t('home.hoursEyebrow')}</div>
            <h2 className="section-title">{t('home.hoursTitle')}</h2>
            <div className="mt-5 h-px w-12 bg-gold-400" />
            <ul className="mt-8 divide-y divide-coal-700 border border-coal-700">
              {(restaurant?.hours || []).map((h, i) => (
                <li key={`${h.day}-${i}`} className="flex items-baseline justify-between px-6 py-4">
                  <span className="text-[11px] uppercase tracking-widest2 text-gold-400">{h.day}</span>
                  <span className="dot-row mx-4 flex-1" />
                  <span className="font-display text-base text-cream-100">{h.time || t('home.openDaily')}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-cream-100/70">{restaurant?.address || t('home.address')}</p>
          </div>

          <div className="flex flex-col justify-center border border-gold-400/40 bg-coal-950 p-10 text-center">
            <div className="eyebrow mb-3">{t('home.eyebrow')}</div>
            <h3 className="font-display text-4xl text-cream-100 md:text-5xl">{t('home.cta1')}</h3>
            <div className="mx-auto mt-5 h-px w-12 bg-gold-400" />
            <p className="mx-auto mt-5 max-w-xs text-sm italic font-display text-cream-100/80">{t('home.cta2')}</p>
            <Link to="/book-table" className="btn-gold mt-8 self-center">{t('home.reserve')}</Link>
          </div>
        </div>
      </section>

      {openItem && <ItemModal item={openItem} onClose={() => setOpenItem(null)} />}
    </>
  );
}
