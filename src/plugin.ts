import type { App, Plugin } from 'vue';
import EmbettyTweet from './components/EmbettyTweet.vue';
import EmbettyVideo from './components/EmbettyVideo.vue';
import type { EmbettyVueOptions } from './types';

const EmbettyPlugin: Plugin<[EmbettyVueOptions?]> = {
  /**
   * @param app The Vue app instance.
   * @param options Options for embetty-vue.
   */
  install(app: App, options: EmbettyVueOptions = {}) {
    app.component('EmbettyTweet', EmbettyTweet);
    app.component('EmbettyVideo', EmbettyVideo);
    app.config.globalProperties._embettyVueOptions = options;
  }
};

export default EmbettyPlugin;
export { EmbettyPlugin, EmbettyTweet, EmbettyVideo };
