import type { VideoImpl } from '../../types';

const VimeoVideo: VideoImpl = {
  /**
   * @returns undefined because no additional video data are required for Vimeo.
   */
  getVideoDataApiEndpoint() {
    return undefined;
  },

  /**
   * @param videoId The ID of the video.
   * @returns The embetty-server API endpoint to get the poster image from.
   */
  getPosterImageApiEndpoint(videoId) {
    return `/video/vimeo/${videoId}-poster-image`;
  },

  /**
   * @param videoData All data required to render the video iframe.
   * @returns The <iframe> playing the video.
   */
  getIframe(videoData) {
    const src = `https://player.vimeo.com/video/${videoData.videoId}?autoplay=1#t=${videoData.startAt}`;
    return `<iframe src="${src}" width="${videoData.width}" height="${videoData.height}" ` +
      'frameborder="0" webkitallowfullscreen mozallowfullscreen msallowfullscreen allowfullscreen></iframe>';
  }
};

export default VimeoVideo;
