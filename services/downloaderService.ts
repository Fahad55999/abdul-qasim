
import { Platform, MediaMetadata, DownloadOption } from '../types';

export const detectPlatform = (url: string): Platform => {
  const lowercaseUrl = url.trim().toLowerCase();
  if (!lowercaseUrl) return Platform.UNKNOWN;
  
  if (/(instagram\.com|instagr\.am)/.test(lowercaseUrl)) return Platform.INSTAGRAM;
  if (/(tiktok\.com)/.test(lowercaseUrl)) return Platform.TIKTOK;
  if (/(youtube\.com|youtu\.be|googlevideo\.com)/.test(lowercaseUrl)) return Platform.YOUTUBE;
  if (/(twitter\.com|x\.com)/.test(lowercaseUrl)) return Platform.TWITTER;
  if (/(facebook\.com|fb\.watch|fb\.com)/.test(lowercaseUrl)) return Platform.FACEBOOK;
  
  return Platform.UNKNOWN;
};

const extractYoutubeId = (url: string): string | null => {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/|youtube\.com\/shorts\/)([^"&?\/\s]{11})/i;
  const match = url.match(regex);
  return match ? match[1] : null;
};

export const fetchMediaInfo = async (url: string, onProgress?: (msg: string) => void): Promise<MediaMetadata> => {
  const platform = detectPlatform(url);
  
  if (platform === Platform.UNKNOWN) {
    throw new Error('Unsupported URL. Please enter a valid link from Instagram, TikTok, YouTube, or X.');
  }

  const steps = [
    `Handshaking with ${platform} API...`,
    'Resolving video stream identifiers...',
    'Analyzing available resolutions...',
    'Bypassing server-side signatures...',
    'Optimizing download routes...'
  ];

  for (const step of steps) {
    if (onProgress) onProgress(step);
    await new Promise(resolve => setTimeout(resolve, 600));
  }

  // Real world demo: Use a valid public MP4 for the "download" link so the user doesn't get a 404
  const workingVideoFile = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
  
  let thumbnail = `https://picsum.photos/seed/${platform + Date.now()}/800/450`;
  let previewUrl = workingVideoFile;
  let title = `${platform} Content`;

  const mockOptions: DownloadOption[] = [];

  if (platform === Platform.YOUTUBE) {
    const id = extractYoutubeId(url);
    if (id) {
      thumbnail = `https://img.youtube.com/vi/${id}/maxresdefault.jpg`;
      previewUrl = `https://www.youtube.com/embed/${id}?autoplay=1&mute=0&rel=0`;
      title = `YouTube Video (${id})`;
      
      // YouTube Specific Qualities
      mockOptions.push(
        { quality: '1440p (2K) Ultra HD', format: 'MP4', size: '84.2 MB', url: workingVideoFile },
        { quality: '1080p Full HD', format: 'MP4', size: '42.1 MB', url: workingVideoFile },
        { quality: '720p HD', format: 'MP4', size: '18.4 MB', url: workingVideoFile },
        { quality: 'Audio Only (High)', format: 'MP3', size: '4.2 MB', url: workingVideoFile }
      );
    }
  } else {
    title = `${platform} Media ${Math.random().toString(36).substring(7).toUpperCase()}`;
    mockOptions.push(
      { quality: '1080p Original', format: 'MP4', size: '28.5 MB', url: workingVideoFile },
      { quality: '720p standard', format: 'MP4', size: '12.1 MB', url: workingVideoFile },
      { quality: 'Audio M4A', format: 'MP3', size: '2.8 MB', url: workingVideoFile }
    );
  }

  return {
    title: title,
    thumbnail: thumbnail,
    platform,
    author: `@creator_official`,
    duration: platform === Platform.YOUTUBE ? '12:45' : '00:58',
    options: mockOptions,
    previewUrl: previewUrl,
  };
};
