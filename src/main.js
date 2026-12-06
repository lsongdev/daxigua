import rawSettings from './engine/settings.js';
import { normalizeSettings } from './engine/normalize-settings.js';
import { createLoadingView } from './ui/loading.js';
import { registerLegacyProject } from './legacy/project.js?v=20261206.9';

import { registerPWA } from './pwa.js';

function loadScript(url) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Failed to load ' + url));
    document.head.appendChild(script);
  });
}

const loading = createLoadingView();
// Temporary compatibility boundary for legacy scene components.
Object.assign(window, {
  gameLoading: loading,
  preloader: undefined,
  adCompleteFlag: false,
  resCompleteFlag: false,
  adEndComplete: false,
  resEndComplete: false
});

async function boot() {
  const settings = normalizeSettings(rawSettings);
  const engine = settings.debug ? 'cocos2d-js.js' : 'cocos2d-js-min.js';
  await loadScript(new URL('../js/' + engine, import.meta.url).href);
  const cc = window.cc;
  if (!cc) throw new Error('Cocos engine is unavailable');

  cc.AssetLibrary.init({
    libraryPath: 'res/import',
    rawAssetsBase: 'res/raw-',
    rawAssets: settings.rawAssets,
    packedAssets: settings.packedAssets,
    md5AssetsMap: settings.md5AssetsMap,
    subpackages: settings.subpackages
  });

  cc.game.run({
    id: 'GameCanvas',
    scenes: settings.scenes,
    debugMode: settings.debug ? cc.debug.DebugMode.INFO : cc.debug.DebugMode.ERROR,
    showFPS: settings.debug,
    frameRate: 60,
    // Register the ESM-hosted project synchronously in onStart, after engine initialization.
    jsList: [],
    groupList: settings.groupList,
    collisionMatrix: settings.collisionMatrix
  }, () => {
    try {
      const requireModule = registerLegacyProject();
      cc.loader.downloader._subpackages = settings.subpackages;
      cc.view.enableRetina(true);
      cc.view.resizeWithBrowserSize(true);
      if (cc.sys.isBrowser) {
        cc.loader.onProgress = (completed, total) => loading.progress(completed, total);
        cc.director.once(cc.Director.EVENT_AFTER_SCENE_LAUNCH, () => {
          cc.loader.onProgress = null;
          loading.ready();
          registerPWA();
        });
      }
      if (cc.sys.isMobile) {
        if (settings.orientation === 'landscape') cc.view.setOrientation(cc.macro.ORIENTATION_LANDSCAPE);
        if (settings.orientation === 'portrait') cc.view.setOrientation(cc.macro.ORIENTATION_PORTRAIT);
        cc.view.enableAutoFullScreen(false);
      }
      if (cc.sys.isBrowser && cc.sys.os === cc.sys.OS_ANDROID) {
        cc.macro.DOWNLOAD_MAX_CONCURRENT = 2;
      }
      const canvas = document.getElementById('GameCanvas');
      requireModule('MainManage').init(settings.launchScene, cc.sys.isBrowser, canvas.style.visibility);
    } catch (error) {
      console.error(error);
      loading.fail();
    }
  });
}

boot().catch(error => {
  console.error(error);
  loading.fail();
});
