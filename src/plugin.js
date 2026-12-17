import EmbettyTweet from './components/EmbettyTweet.vue';
import EmbettyVideo from './components/EmbettyVideo.vue';

const EmbettyPlugin = {
  /**
   * @param {!import('vue').App} app The Vue app instance.
   * @param {?EmbettyVueOptions} options Options for embetty-vue.
   */
  install(app, options = {}) {
    app.component('EmbettyTweet', EmbettyTweet);
    app.component('EmbettyVideo', EmbettyVideo);
    app.config.globalProperties._embettyVueOptions = options;
  }
};

export default EmbettyPlugin;
export { EmbettyPlugin, EmbettyTweet, EmbettyVideo };
