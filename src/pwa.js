// Installation and offline support are optional: never block gameplay on a SW failure.
export function registerPWA() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) return;
  navigator.serviceWorker.register(new URL('../sw.js', import.meta.url), {
    updateViaCache: 'none'
  }).catch(error => console.warn('Offline cache unavailable', error));
}
