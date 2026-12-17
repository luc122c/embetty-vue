import { EmbettyPlugin } from './plugin.js';

// auto install
if (typeof window !== 'undefined' && window.Vue && typeof window.Vue.createApp === 'function') {
  const baseUrlMeta = document.querySelector('meta[data-embetty-server]');

  /** @type EmbettyVueOptions */
  const embettyVueOptions = {
    serverUrl: baseUrlMeta !== null ? baseUrlMeta.getAttribute('data-embetty-server') : undefined
  };

  // In Vue 3 the app instance is created by the user, so hook into createApp
  // to install the plugin on every app that is created via the global build.
  const originalCreateApp = window.Vue.createApp;
  window.Vue.createApp = (...args) => {
    const app = originalCreateApp(...args);
    app.use(EmbettyPlugin, embettyVueOptions);
    return app;
  };

  // escape hatch for users who prefer to install the plugin manually
  window.EmbettyVue = EmbettyPlugin;
}
