import type { MountingOptions } from '@vue/test-utils';
import { mount } from '@vue/test-utils';
import { afterEach, describe, expect, it, vi } from 'vitest';

import EmbettyVideo from '../src/components/EmbettyVideo.vue';
import { EmbettyPlugin } from '../src/plugin';

const globalOptions: NonNullable<MountingOptions<typeof EmbettyVideo>['global']> = {
  plugins: [[EmbettyPlugin, { serverUrl: 'http://localhost:3000' }]]
};

describe('EmbettyVideo', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders the poster and activates the video on click', async () => {
    const wrapper = mount(EmbettyVideo, {
      props: { type: 'youtube', videoId: 'm6UOo2YGbIE' },
      global: globalOptions
    });

    expect(wrapper.find('.poster').exists()).toBe(true);
    expect(wrapper.find('iframe').exists()).toBe(false);
    expect(wrapper.find('.poster').attributes('style')).toContain(
      'http://localhost:3000/video/youtube/m6UOo2YGbIE-poster-image'
    );

    await wrapper.find('button.playbutton').trigger('click');

    expect(wrapper.emitted('activated')).toHaveLength(1);
    expect(wrapper.find('iframe').exists()).toBe(true);
    expect(wrapper.find('iframe').attributes('src')).toContain('youtube-nocookie.com/embed/m6UOo2YGbIE');
  });

  it('uses the server URL prop over the global option', () => {
    const wrapper = mount(EmbettyVideo, {
      props: {
        type: 'youtube',
        videoId: 'm6UOo2YGbIE',
        serverUrl: 'http://example.com/embetty'
      },
      global: globalOptions
    });

    expect(wrapper.find('.poster').attributes('style')).toContain(
      'http://example.com/embetty/video/youtube/m6UOo2YGbIE-poster-image'
    );
  });

  it('validates the type prop', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    expect(EmbettyVideo.props.type.validator!('youtube')).toBe(true);
    expect(EmbettyVideo.props.type.validator!('unknown')).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Expected one of'));
  });

  it('validates the video ID prop', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    expect(EmbettyVideo.props.videoId.validator!('m6UOo2YGbIE')).toBe(true);
    expect(EmbettyVideo.props.videoId.validator!('https://example.com/video.mp4')).toBe(true);
    expect(EmbettyVideo.props.videoId.validator!('no')).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Expected a valid video ID'));
  });

  it('validates the startAt prop', () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});

    expect(EmbettyVideo.props.startAt.validator!(97)).toBe(true);
    expect(EmbettyVideo.props.startAt.validator!('97')).toBe(true);
    expect(EmbettyVideo.props.startAt.validator!('1h23m45s')).toBe(true);
    expect(EmbettyVideo.props.startAt.validator!(-1)).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Expected a non-negative integer'));
    expect(EmbettyVideo.props.startAt.validator!('abc')).toBe(false);
    expect(warn).toHaveBeenCalledWith(expect.stringContaining('Expected a valid time string'));
  });
});
