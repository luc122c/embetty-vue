import type { VideoImpl } from '../../types';

const YoutubeVideo: VideoImpl = {
  /**
   * @returns undefined because no additional video data are required for YouTube.
   */
  getVideoDataApiEndpoint() {
    return undefined;
  },

  /**
   * @param videoId The ID of the video.
   * @returns The embetty-server API endpoint to get the poster image from.
   */
  getPosterImageApiEndpoint(videoId) {
    return `/video/youtube/${videoId}-poster-image`;
  },

  /**
   * @param videoData All data required to render the video iframe.
   * @returns The <iframe> playing the video.
   */
  getIframe(videoData) {
    const src = `https://www.youtube-nocookie.com/embed/${videoData.videoId}?autoplay=1&start=${videoData.startAt}`;
    return `<iframe src="${src}" width="${videoData.width}" height="${videoData.height}" ` +
      'frameborder="0" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture" ' +
      'webkitallowfullscreen mozallowfullscreen msallowfullscreen allowfullscreen></iframe>';
  }
};

export default YoutubeVideo;
