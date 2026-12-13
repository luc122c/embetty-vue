import { createApp } from 'vue';
import { describe, expect, it, vi } from 'vitest';

import { EmbettyPlugin, EmbettyTweet, EmbettyVideo } from '../src/plugin';

describe('EmbettyPlugin', () => {
  it('registers both components and the global options', () => {
    const app = createApp({});

    app.use(EmbettyPlugin, { serverUrl: 'http://localhost:3000', posterImageMode: 'contain' });

    expect(app.component('EmbettyTweet')).toBe(EmbettyTweet);
    expect(app.component('EmbettyVideo')).toBe(EmbettyVideo);
    expect(app.config.globalProperties._embettyVueOptions).toEqual({
      serverUrl: 'http://localhost:3000',
      posterImageMode: 'contain'
    });
  });

  it('defaults the global options to an empty object', () => {
    const app = createApp({});

    app.use(EmbettyPlugin);

    expect(app.config.globalProperties._embettyVueOptions).toEqual({});
  });

});

describe('browser wrapper', () => {
  it('auto-installs the plugin on apps created via the global build', async () => {
    vi.resetModules();
    const use = vi.fn();
    const originalCreateApp = vi.fn((..._args: unknown[]) => ({ use }));
    const vueGlobal = { createApp: originalCreateApp };
    window.Vue = vueGlobal as unknown as Window['Vue'];

    await import('../src/browser-wrapper.js');

    const app = vueGlobal.createApp({});

    expect(originalCreateApp).toHaveBeenCalledOnce();
    expect(use).toHaveBeenCalledOnce();
    const [installedPlugin, installedOptions] = use.mock.calls[0];
    expect(installedPlugin).toBe(window.EmbettyVue);
    expect(typeof installedPlugin.install).toBe('function');
    expect(installedOptions).toEqual({ serverUrl: undefined });
    expect(app).toEqual({ use });

    delete window.Vue;
    delete window.EmbettyVue;
  });
});
