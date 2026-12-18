import type { VideoImpl } from '../../types';

const NativeVideo: VideoImpl = {
  /**
   * @returns undefined because no additional video data are required for native videos.
   */
  getVideoDataApiEndpoint() {
    return undefined;
  },

  /**
   * @returns undefined because poster images for native videos are not yet supported by the server.
   */
  getPosterImageApiEndpoint() {
    return undefined;
  },

  /**
   * @param videoData All data required to render the video element.
   * @returns The <video> element playing the video.
   */
  getIframe(videoData) {
    return `<video width="${videoData.width}" height="${videoData.height}" autoplay controls><source src="${videoData.videoId}" /></video>`;
  }
};

export default NativeVideo;
