import type { App } from 'vue';
import type { EmbettyVueOptions } from './types';
import { EmbettyPlugin } from './plugin';

declare global {
  interface Window {
    Vue?: { createApp: (...args: unknown[]) => App };
    EmbettyVue?: typeof EmbettyPlugin;
  }
}

// auto install
if (typeof window !== 'undefined' && window.Vue && typeof window.Vue.createApp === 'function') {
  const baseUrlMeta = document.querySelector('meta[data-embetty-server]');

  const embettyVueOptions: EmbettyVueOptions = {
    serverUrl: baseUrlMeta !== null ? baseUrlMeta.getAttribute('data-embetty-server') ?? undefined : undefined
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
