import { useEffect, useState } from 'react';
import { setupPWA, applyUpdate } from '../pwa.js';
import { Icon, Icons } from './Icons.jsx';
import { useT } from '../i18n/LanguageContext.jsx';

const INSTALL_DISMISSED_KEY = 'dt-pwa-dismissed';
const DISMISS_TTL_MS = 1000 * 60 * 60 * 24 * 7;

const isIos = () => typeof navigator !== 'undefined' && /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
const isStandalone = () => typeof window !== 'undefined' && (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true);

export default function PWAStatus() {
  const { t } = useT();
  const [installEvt, setInstallEvt] = useState(null);
  const [showInstall, setShowInstall] = useState(false);
  const [showIosHelp, setShowIosHelp] = useState(false);
  const [updateReady, setUpdateReady] = useState(false);
  const [offlineReady, setOfflineReady] = useState(false);
  const [offlineDismissed, setOfflineDismissed] = useState(false);

  useEffect(() => {
    setupPWA({ onNeedRefresh: () => setUpdateReady(true), onOfflineReady: () => setOfflineReady(true) });
  }, []);

  useEffect(() => {
    if (isStandalone()) return;
    const dismissedAt = Number(localStorage.getItem(INSTALL_DISMISSED_KEY) || 0);
    if (Date.now() - dismissedAt < DISMISS_TTL_MS) return;

    const onPrompt = (e) => { e.preventDefault(); setInstallEvt(e); setShowInstall(true); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    if (isIos() && !window.navigator.standalone) {
      const timer = setTimeout(() => setShowIosHelp(true), 4000);
      return () => { window.removeEventListener('beforeinstallprompt', onPrompt); clearTimeout(timer); };
    }
    return () => window.removeEventListener('beforeinstallprompt', onPrompt);
  }, []);

  useEffect(() => {
    const onInstalled = () => { setShowInstall(false); setShowIosHelp(false); };
    window.addEventListener('appinstalled', onInstalled);
    return () => window.removeEventListener('appinstalled', onInstalled);
  }, []);

  const dismissInstall = () => {
    localStorage.setItem(INSTALL_DISMISSED_KEY, String(Date.now()));
    setShowInstall(false); setShowIosHelp(false);
  };

  const install = async () => {
    if (!installEvt) return;
    installEvt.prompt();
    const result = await installEvt.userChoice;
    if (result.outcome === 'dismissed') dismissInstall();
    setInstallEvt(null); setShowInstall(false);
  };

  return (
    <>
      {updateReady && (
        <div className="fixed inset-x-0 top-0 z-[200] flex justify-center px-4 pt-3">
          <div className="flex w-full max-w-xl items-center gap-3 border border-gold-400/40 bg-coal-950 px-4 py-3 text-cream-100 shadow-deep">
            <Icon d={Icons.bell} className="h-4 w-4 text-gold-400" />
            <div className="min-w-0 flex-1 text-sm">
              <div className="font-display text-base text-cream-100">{t('pwa.newVersion')}</div>
              <div className="text-xs text-cream-100/70">{t('pwa.refreshHint')}</div>
            </div>
            <button onClick={() => applyUpdate()} className="btn-gold !py-2 !px-4 !text-[10px]">{t('pwa.reload')}</button>
            <button onClick={() => setUpdateReady(false)} className="text-cream-500 hover:text-gold-300" aria-label={t('common.close')}>
              <Icon d={Icons.close} className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {offlineReady && !offlineDismissed && (
        <div className="fixed bottom-4 end-4 z-[150]">
          <div className="flex items-center gap-3 border border-gold-400/40 bg-coal-900 px-4 py-2 text-xs text-cream-100">
            <Icon d={Icons.check} className="h-3.5 w-3.5 text-gold-400" />
            {t('pwa.offlineReady')}
            <button onClick={() => setOfflineDismissed(true)} className="text-cream-500 hover:text-gold-300" aria-label={t('common.close')}>
              <Icon d={Icons.close} className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}

      {(showInstall || showIosHelp) && (
        <div className="fixed inset-x-0 bottom-0 z-[150] flex justify-center px-3 pb-3 md:bottom-6 md:end-6 md:start-auto md:justify-end md:pb-0 md:pe-0">
          <div className="w-full max-w-sm border border-gold-400/40 bg-coal-900 p-5 shadow-deep">
            <div className="flex items-start gap-3">
              <img src="/icons/icon-192.png" alt="" className="h-12 w-12 flex-shrink-0 border border-coal-700" />
              <div className="min-w-0 flex-1">
                <div className="font-display text-lg text-cream-100">{t('pwa.installTitle')}</div>
                <div className="mt-0.5 text-xs text-cream-100/70">{showIosHelp ? t('pwa.iosBody') : t('pwa.installBody')}</div>
              </div>
              <button onClick={dismissInstall} className="text-cream-500 hover:text-gold-300" aria-label={t('common.close')}>
                <Icon d={Icons.close} className="h-4 w-4" />
              </button>
            </div>

            {showInstall && installEvt && (
              <div className="mt-4 flex gap-2">
                <button onClick={dismissInstall} className="btn-outline-gold flex-1 !py-2.5">{t('pwa.notNow')}</button>
                <button onClick={install} className="btn-gold flex-1 !py-2.5">{t('pwa.install')}</button>
              </div>
            )}

            {showIosHelp && (
              <ol className="mt-4 space-y-2 border border-coal-700 bg-coal-950 p-3 text-xs text-cream-100/80">
                {[1, 2, 3].map((n) => (
                  <li key={n} className="flex items-start gap-2">
                    <span className="grid h-5 w-5 flex-shrink-0 place-content-center bg-gold-400 text-[10px] font-bold text-coal-900">{n}</span>
                    {n === 1 && (<>{t('pwa.iosStep1Pre')} <strong className="text-gold-300">{t('pwa.iosStep1Bold')}</strong> {t('pwa.iosStep1Post')}</>)}
                    {n === 2 && (<>{t('pwa.iosStep2Pre')} <strong className="text-gold-300">{t('pwa.iosStep2Bold')}</strong>.</>)}
                    {n === 3 && (<>{t('pwa.iosStep3Pre')} <strong className="text-gold-300">{t('pwa.iosStep3Bold')}</strong> {t('pwa.iosStep3Post')}</>)}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}
    </>
  );
}
