export interface EmbettyVueOptions {
  serverUrl?: string;
  posterImageMode?: 'cover' | 'contain';
}

export interface VideoData {
  width: number;
  height: number;
  videoId: string;
  startAt: number;
  /** Data fetched from the embetty server, if any. */
  serverData?: any;
}

export interface VideoImpl {
  getVideoDataApiEndpoint(videoId: string): string | undefined;
  getPosterImageApiEndpoint(videoId: string): string | undefined;
  getIframe(videoData: VideoData): string;
}
