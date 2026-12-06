import rawSettings from './engine/settings.js';
import { normalizeSettings } from './engine/normalize-settings.js';
import { createLoadingView } from './ui/loading.js?v=20261206.11';
import { registerLegacyProject } from './legacy/project.js?v=20261206.10';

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
      registerLegacyProject();
      cc.loader.downloader._subpackages = settings.subpackages;
      // Preserve the page's viewport-fit settings; Creator's legacy Safari meta adjustment adds minimal-ui.
      cc.view.adjustViewportMeta(false);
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
      cc.director.loadScene(settings.launchScene, error => {
        if (error) {
          console.error(error);
          loading.fail();
        }
      });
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
