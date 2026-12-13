import type { MountingOptions } from '@vue/test-utils';
import { flushPromises, mount } from '@vue/test-utils';
import { describe, expect, it, vi } from 'vitest';

import EmbettyTweet from '../src/components/EmbettyTweet.vue';
import { EmbettyPlugin } from '../src/plugin';

const tweetData = {
  id_str: '928365837123227654',
  full_text: 'Hello world',
  created_at: 'Wed Nov 07 12:00:00 +0000 2018',
  in_reply_to_status_id_str: null,
  user: {
    name: 'Test User',
    screen_name: 'testuser'
  },
  entities: {
    urls: [{
      url: 'https://example.com',
      title: 'Example title',
      description: 'Example description'
    }]
  },
  extended_entities: {
    media: [{ url: 'https://example.com/photo' }]
  }
};

const globalOptions: NonNullable<MountingOptions<typeof EmbettyTweet>['global']> = {
  plugins: [[EmbettyPlugin, { serverUrl: 'http://localhost:3000' }]]
};

describe('EmbettyTweet', () => {
  it('fetches and renders the tweet', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      json: () => Promise.resolve(structuredClone(tweetData))
    });
    vi.stubGlobal('fetch', fetchMock);

    const wrapper = mount(EmbettyTweet, {
      props: { status: '928365837123227654' },
      global: globalOptions
    });
    await flushPromises();

    expect(fetchMock).toHaveBeenCalledWith('http://localhost:3000/tweet/928365837123227654');
    expect(wrapper.text()).toContain('Test User');
    expect(wrapper.text()).toContain('@testuser');
    expect(wrapper.text()).toContain('Hello world');
    expect(wrapper.find('img[src="http://localhost:3000/tweet/928365837123227654-profile-image"]').exists()).toBe(true);
    expect(wrapper.find('.links h3').text()).toBe('Example title');
    expect(wrapper.find('.media img').attributes('src')).toBe('http://localhost:3000/tweet/928365837123227654-images-0');
  });

  it('renders the answered tweet for replies', async () => {
    const fetchMock = vi.fn((url: string) => Promise.resolve({
      json: () => Promise.resolve(
        url.endsWith('/928365837123227654')
          ? { ...structuredClone(tweetData), in_reply_to_status_id_str: '123456789' }
          : structuredClone(tweetData)
      )
    }));
    vi.stubGlobal('fetch', fetchMock);

    const wrapper = mount(EmbettyTweet, {
      props: { status: '928365837123227654' },
      global: globalOptions
    });
    await flushPromises();

    expect(fetchMock).toHaveBeenCalledWith('http://localhost:3000/tweet/123456789');
    expect(wrapper.find('.embetty-tweet.answered').exists()).toBe(true);
  });

  it('validates the status prop', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    expect(EmbettyTweet.props.status.validator!('928365837123227654')).toBe(true);
    expect(EmbettyTweet.props.status.validator!('abc')).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Expected a valid Twitter status ID'));
  });
});
