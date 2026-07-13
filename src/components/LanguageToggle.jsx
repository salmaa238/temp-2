import { useT } from '../i18n/LanguageContext.jsx';
import { Icon, Icons } from './Icons.jsx';

export default function LanguageToggle({ className = '' }) {
  const { lang, toggle, t } = useT();
  return (
    <button
      onClick={toggle}
      className={`inline-flex h-9 items-center gap-1.5 border border-gold-400/40 px-3 text-[10px] font-semibold uppercase tracking-widest2 text-gold-300 transition hover:bg-gold-400 hover:text-coal-900 ${className}`}
      aria-label={t('common.language')}
    >
      <Icon d={Icons.globe} className="h-3.5 w-3.5" />
      <span className={lang === 'en' ? 'text-gold-300' : 'opacity-50'}>EN</span>
      <span className="opacity-30">·</span>
      <span className={lang === 'ar' ? 'text-gold-300' : 'opacity-50'}>ع</span>
    </button>
  );
}
