import { useNavigate, useParams } from 'react-router-dom';
import { useRestaurant } from '../api/hooks.js';
import { Icon, Icons, Monogram } from '../components/Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

export default function QRTableLanding() {
  const { t, lang } = useT();
  const { data: restaurant } = useRestaurant();
  const { tableId = 'T07' } = useParams();
  const navigate = useNavigate();

  return (
    <section className="relative min-h-[calc(100vh-72px)] overflow-hidden bg-coal-950">
      <div className="absolute inset-0 opacity-40" style={{ backgroundImage: `url(${restaurant.ambientImage || ''})`, backgroundSize: 'cover', filter: 'grayscale(1) brightness(0.5)' }} />
      <div className="relative mx-auto max-w-2xl px-4 py-16 md:px-8 md:py-24">
        <div className="border border-gold-400/40 bg-coal-900 shadow-deep">
          <div className="border-b border-coal-700 p-8 text-center">
            <span className="text-gold-400"><Monogram className="mx-auto h-12 w-12" /></span>
            <div className="eyebrow mt-4">{t('qr.welcome')}</div>
            <h1 className="mt-3 font-display text-4xl text-cream-100 md:text-5xl">{t('qr.title')}</h1>
            <div className="mx-auto mt-4 h-px w-12 bg-gold-400" />
            <p className="mx-auto mt-4 max-w-md text-sm text-cream-100/80">
              {t('qr.sub')} <span className="text-gold-300">{t('table.tableNum')} {tableId}</span>. {t('qr.hint')}
            </p>
          </div>

          <div className="grid gap-px bg-coal-700 sm:grid-cols-2">
            <div className="bg-coal-900 p-6">
              <div className="text-[10px] uppercase tracking-widest2 text-gold-400 mb-2">{t('qr.wifi')}</div>
              <div className="font-mono text-sm text-cream-100">{t('qr.network')}: <span className="font-semibold text-gold-300">DarkTable</span></div>
              <div className="font-mono text-sm text-cream-100">{t('qr.password')}: <span className="font-semibold text-gold-300">welcome2024</span></div>
            </div>
            <div className="bg-coal-900 p-6">
              <div className="text-[10px] uppercase tracking-widest2 text-gold-400 mb-2">{t('qr.sommelier')}</div>
              <div className="text-sm text-cream-100/80">{t('qr.sommelierBody')}</div>
            </div>
          </div>

          <div className="flex flex-col gap-3 p-6 sm:flex-row">
            <button onClick={() => navigate(`/table?table=${tableId}`)} className="btn-gold flex-1 !py-4">{t('qr.start')}</button>
            <button onClick={() => navigate('/')} className="btn-outline-gold flex-1 !py-4">{t('qr.browse')}</button>
          </div>
        </div>
      </div>
    </section>
  );
}
