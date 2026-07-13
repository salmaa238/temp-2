import { useMemo } from 'react';
import PageHeader from '../components/PageHeader.jsx';
import { Icon, Icons } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';
import { useRestaurant } from '../api/hooks.js';

export default function AboutUs() {
  const { t, lang } = useT();
  const { data: restaurant } = useRestaurant();
  const values = [
    { icon: Icons.fire, body: t('about.v1') },
    { icon: Icons.star, body: t('about.v2') },
    { icon: Icons.clock, body: t('about.v3') },
  ];

  return (
    <>
      <PageHeader eyebrow={t('about.eyebrow')} title={t('about.title')} subtitle={t('about.subtitle')} />

      <section className="bg-coal-900 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
          <div className="overflow-hidden border border-coal-700">
            <img src={restaurant.fireImage || ''} alt="" className="aspect-[4/5] w-full object-cover grayscale" />
          </div>
          <div>
            <div className="eyebrow">{t('about.p1Title')}</div>
            <h2 className="section-title mt-2">{t('about.p1Title')}</h2>
            <div className="mt-5 h-px w-12 bg-gold-400" />
            <p className="mt-6 text-base text-cream-100/80 leading-relaxed">{t('about.p1')}</p>
          </div>
        </div>
      </section>

      <section className="border-y border-coal-700 bg-coal-950 py-16 md:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 md:grid-cols-2 md:px-8">
          <div className="order-2 md:order-1">
            <div className="eyebrow">{t('about.p2Title')}</div>
            <h2 className="section-title mt-2">{t('about.p2Title')}</h2>
            <div className="mt-5 h-px w-12 bg-gold-400" />
            <p className="mt-6 text-base text-cream-100/80 leading-relaxed">{t('about.p2')}</p>
          </div>
          <div className="order-1 overflow-hidden border border-coal-700 md:order-2">
            <img src={restaurant.ambientImage || ''} alt="" className="aspect-[4/5] w-full object-cover grayscale" />
          </div>
        </div>
      </section>

      <section className="bg-coal-900 py-16 md:py-24">
        <div className="mx-auto max-w-5xl px-4 md:px-8">
          <div className="grid gap-px bg-coal-700 sm:grid-cols-3">
            {values.map((v, i) => (
              <div key={i} className="bg-coal-900 p-8 text-center">
                <Icon d={v.icon} className="mx-auto h-6 w-6 text-gold-400" />
                <p className="mt-5 text-sm italic font-display text-cream-100/90">"{v.body}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
