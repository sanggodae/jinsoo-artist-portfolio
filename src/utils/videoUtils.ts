/**
 * Utility functions for video URL parsing, YouTube ID extraction,
 * thumbnail generation, and first-frame capture.
 */

// In-memory cache for extracted video frame thumbnails to avoid re-rendering
const thumbnailCache = new Map<string, string>();

/**
 * Extracts the 11-character YouTube video ID from various YouTube URL formats.
 * Supports:
 * - https://www.youtube.com/watch?v=VIDEO_ID
 * - https://m.youtube.com/watch?v=VIDEO_ID
 * - https://youtu.be/VIDEO_ID
 * - https://www.youtube.com/shorts/VIDEO_ID
 * - https://www.youtube.com/embed/VIDEO_ID
 * - https://www.youtube.com/v/VIDEO_ID
 * - URLs with additional query parameters (&t=..., ?si=..., etc.)
 */
export function extractYouTubeId(url: string | null | undefined): string | null {
  if (!url || typeof url !== 'string') return null;
  const trimmed = url.trim();

  // 1. youtu.be/ID
  const shortMatch = trimmed.match(/(?:https?:\/\/)?(?:www\.)?youtu\.be\/([a-zA-Z0-9_-]{11})/);
  if (shortMatch) return shortMatch[1];

  // 2. youtube.com/shorts/ID
  const shortsMatch = trimmed.match(/(?:https?:\/\/)?(?:www\.)?youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  if (shortsMatch) return shortsMatch[1];

  // 3. youtube.com/(embed|v|live)/ID
  const embedMatch = trimmed.match(/(?:https?:\/\/)?(?:www\.)?youtube\.com\/(?:embed|v|live)\/([a-zA-Z0-9_-]{11})/);
  if (embedMatch) return embedMatch[1];

  // 4. youtube.com/watch?v=ID or m.youtube.com/watch?v=ID
  const watchMatch = trimmed.match(/(?:https?:\/\/)?(?:(?:www|m)\.)?youtube\.com\/watch\?(?:.*&)?v=([a-zA-Z0-9_-]{11})/);
  if (watchMatch) return watchMatch[1];

  // 5. Fallback regex
  const generalMatch = trimmed.match(/(?:youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]{11})/);
  if (generalMatch) return generalMatch[1];

  return null;
}

/**
 * Checks whether a given URL is a valid YouTube link.
 */
export function isYouTubeUrl(url: string | null | undefined): boolean {
  return !!extractYouTubeId(url);
}

/**
 * Returns the official YouTube thumbnail image URL for a video ID or URL.
 */
export function getYouTubeThumbnailUrl(
  idOrUrl: string,
  quality: 'maxres' | 'hq' | 'mq' = 'hq'
): string {
  const videoId =
    idOrUrl.length === 11 && !idOrUrl.includes('/')
      ? idOrUrl
      : extractYouTubeId(idOrUrl);
  if (!videoId) return '';

  if (quality === 'maxres') {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  }
  if (quality === 'mq') {
    return `https://img.youtube.com/vi/${videoId}/mqdefault.jpg`;
  }
  return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

/**
 * Generates privacy-enhanced YouTube embed URL.
 */
export function getYouTubeEmbedUrl(idOrUrl: string, autoplay: boolean = true): string {
  const videoId =
    idOrUrl.length === 11 && !idOrUrl.includes('/')
      ? idOrUrl
      : extractYouTubeId(idOrUrl);
  if (!videoId) return '';

  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    playsinline: '1',
  });
  if (autoplay) {
    params.set('autoplay', '1');
  }

  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

/**
 * Checks if a URL represents a video (YouTube, Storage video, or video file extension).
 */
export function isVideoUrl(url: string | null | undefined): boolean {
  if (!url || typeof url !== 'string') return false;
  if (isYouTubeUrl(url)) return true;
  const lower = url.toLowerCase();
  return (
    lower.includes('.mp4') ||
    lower.includes('.webm') ||
    lower.includes('.mov') ||
    lower.includes('.m4v') ||
    lower.includes('.ogg') ||
    lower.includes('/videos/') ||
    lower.includes('video_')
  );
}

/**
 * Extracts the first frame of an HTML5 video as a data URL (JPEG).
 * Caches successful extractions in memory.
 */
export function extractVideoThumbnail(
  videoSource: string | File
): Promise<string> {
  const cacheKey = typeof videoSource === 'string' ? videoSource : `${videoSource.name}_${videoSource.size}_${videoSource.lastModified}`;
  if (thumbnailCache.has(cacheKey)) {
    return Promise.resolve(thumbnailCache.get(cacheKey)!);
  }

  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined') {
      return reject(new Error('Window unavailable'));
    }

    const video = document.createElement('video');
    video.crossOrigin = 'anonymous';
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;

    let objectUrl = '';
    if (typeof videoSource === 'string') {
      video.src = videoSource;
    } else {
      objectUrl = URL.createObjectURL(videoSource);
      video.src = objectUrl;
    }

    let isResolved = false;

    const cleanup = () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
      video.removeAttribute('src');
      video.load();
      video.remove();
    };

    video.onloadedmetadata = () => {
      // Seek slightly into the video (0.1s to 0.5s) to avoid black frames at 0s
      try {
        const seekTime = Math.min(0.2, (video.duration || 1) / 3);
        video.currentTime = seekTime;
      } catch {
        video.currentTime = 0;
      }
    };

    video.onseeked = () => {
      if (isResolved) return;
      try {
        const canvas = document.createElement('canvas');
        const width = video.videoWidth || 640;
        const height = video.videoHeight || 360;
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
          thumbnailCache.set(cacheKey, dataUrl);
          isResolved = true;
          cleanup();
          resolve(dataUrl);
        } else {
          isResolved = true;
          cleanup();
          reject(new Error('Canvas context unavailable'));
        }
      } catch (err) {
        isResolved = true;
        cleanup();
        reject(err);
      }
    };

    video.onerror = () => {
      if (isResolved) return;
      isResolved = true;
      cleanup();
      reject(new Error('Video element failed to load'));
    };

    // Timeout safety in case video cannot be seeked
    setTimeout(() => {
      if (!isResolved) {
        isResolved = true;
        cleanup();
        reject(new Error('Thumbnail extraction timed out'));
      }
    }, 7000);
  });
}
