import type { EmbettyVueOptions } from './types';

declare module 'vue' {
  interface ComponentCustomProperties {
    _embettyVueOptions: EmbettyVueOptions;
  }
}

export {};
