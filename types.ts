
export enum Platform {
  INSTAGRAM = 'Instagram',
  TIKTOK = 'TikTok',
  YOUTUBE = 'YouTube',
  TWITTER = 'Twitter',
  FACEBOOK = 'Facebook',
  UNKNOWN = 'Unknown'
}

export interface DownloadOption {
  quality: string;
  format: 'MP4' | 'MP3' | 'JPG';
  size?: string;
  url: string;
}

export interface MediaMetadata {
  title: string;
  thumbnail: string;
  platform: Platform;
  author?: string;
  duration?: string;
  options: DownloadOption[];
  previewUrl: string;
}

export interface AppState {
  url: string;
  isLoading: boolean;
  error: string | null;
  result: MediaMetadata | null;
}
