import { resolve } from 'node:path';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

export default defineConfig(function({ mode }) {
  const isBrowserBuild = mode === 'browser' || mode === 'browser-min';
  const shouldMinify = mode === 'browser-min';
  const minSuffix = shouldMinify ? '.min' : '';

  return {
    plugins: [
      vue(),
      ...(isBrowserBuild ? [] : [{
        name: 'no-css',
        generateBundle(options, bundle) {
          for (const key of Object.keys(bundle)) {
            if (key.endsWith('.css')) {
              delete bundle[key];
            }
          }
        }
      }])
    ],
    test: {
      environment: 'jsdom',
      clearMocks: true,
      mockReset: true,
      restoreMocks: true,
      unstubGlobals: true,
      unstubEnvs: true
    },
    build: {
      lib: {
        entry: resolve(import.meta.dirname, isBrowserBuild ? 'src/browser-wrapper.js' : 'src/plugin.js'),
        name: 'EmbettyVue',
        formats: isBrowserBuild ? ['iife'] : ['es', 'cjs'],
        fileName: isBrowserBuild
          ? () => `embetty-vue.browser${minSuffix}.js`
          : (format) => (format === 'es' ? 'embetty-vue.mjs' : 'embetty-vue.cjs')
      },
      rollupOptions: {
        external: isBrowserBuild ? ['vue'] : ['vue', 'vue-ts-types'],
        output: {
          globals: {
            vue: 'Vue'
          },
          ...(
            isBrowserBuild
              ? { assetFileNames: () => `embetty-vue${minSuffix}.css` }
              : { exports: 'named' }
          )
        }
      },
      cssCodeSplit: false,
      cssMinify: shouldMinify ? 'esbuild' : false,
      minify: shouldMinify ? 'esbuild' : false,
      emptyOutDir: false
    }
  };
});
