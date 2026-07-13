import { registerSW } from 'virtual:pwa-register';

let _updateSW = () => Promise.resolve();

export function setupPWA({ onNeedRefresh, onOfflineReady } = {}) {
  if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return;
  _updateSW = registerSW({
    immediate: true,
    onNeedRefresh: () => onNeedRefresh?.(),
    onOfflineReady: () => onOfflineReady?.(),
  });
}

export function applyUpdate() {
  return _updateSW(true);
}
