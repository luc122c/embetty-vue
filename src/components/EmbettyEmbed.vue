<script lang="ts">
import EMBETTY_LOGO from '../assets/embetty.svg?raw';
import { defineComponent } from 'vue';
import { stringProp } from 'vue-ts-types';

export default defineComponent({
  name: 'EmbettyEmbed',
  props: {
    serverUrl: stringProp().nullable
  },
  /**
   * @returns Component's data.
   */
  data() {
    return {
      embettyLogo: EMBETTY_LOGO,

      fetched: false,
      // The shape depends on the API endpoint (tweet or video) and is
      // narrowed in the child components.
      data: undefined as any
    };
  },
  computed: {
    /**
     * Override this in child components!
     * @returns The URL to query for data in this component.
     */
    url(): string | undefined {
      return undefined;
    },

    /**
     * @returns The server URL, either from this component's prop or the global config.
     */
    _serverUrl(): string {
      if (this.serverUrl) {
        return this.serverUrl;
      }

      if (!this._embettyVueOptions.serverUrl) {
        throw new Error(`serverUrl is neither set directly on the ${this.$options.name} component nor globally.`);
      }

      return this._embettyVueOptions.serverUrl;
    }
  },
  watch: {
    url: {
      immediate: true,
      /**
       * @param url The newly set URL.
       */
      handler(url: string | undefined) {
        if (url) {
          this.fetchData();
        }
      }
    }
  },
  methods: {
    /**
     * Calls the API of embetty-server using the url set in the calling (child) component.
     */
    async fetchData() {
      // skip fetching in SSR
      if (typeof window === 'undefined') {
        return;
      }

      const response = await window.fetch(this.url!);
      this.data = await response.json();
      this.fetched = true;
    },

    /**
     * @param apiEndpoint The API endpoint of the embetty-server.
     * @returns The given URL, prepended with the embetty-server base URL.
     */
    _api(apiEndpoint?: string): string | undefined {
      return apiEndpoint ? (this._serverUrl + apiEndpoint) : undefined;
    }
  }
});
</script>
