import { createApp } from 'vue';
import App from './App.vue';

import EmbettyVue from './plugin';

createApp(App)
  .use(EmbettyVue, {
    serverUrl: 'http://localhost:3000'
  })
  .mount('#app');
