import React, { useState, useEffect, useRef } from 'react';
import { Play, Video, AlertCircle, Film, RefreshCw } from 'lucide-react';
import {
  extractYouTubeId,
  isYouTubeUrl,
  getYouTubeThumbnailUrl,
  getYouTubeEmbedUrl,
  extractVideoThumbnail,
} from '../../utils/videoUtils';

interface VideoPlayerPreviewProps {
  url: string;
  title?: string;
  posterImage?: string;
  mode?: 'card' | 'detail';
  autoPlayOnPlayClick?: boolean;
  className?: string;
  onPlayStateChange?: (isPlaying: boolean) => void;
}

export const VideoPlayerPreview: React.FC<VideoPlayerPreviewProps> = ({
  url,
  title = '동영상',
  posterImage,
  mode = 'card',
  autoPlayOnPlayClick = true,
  className = '',
  onPlayStateChange,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [extractedThumbnail, setExtractedThumbnail] = useState<string | null>(null);
  const [isThumbLoading, setIsThumbLoading] = useState<boolean>(false);
  const [thumbError, setThumbError] = useState<boolean>(false);
  const [ytQualityIndex, setYtQualityIndex] = useState<number>(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const youtubeId = extractYouTubeId(url);
  const isYt = !!youtubeId;

  // For YouTube: try hqdefault first, then mqdefault
  const ytThumbUrls = isYt && youtubeId
    ? [
        getYouTubeThumbnailUrl(youtubeId, 'hqdefault' as any),
        getYouTubeThumbnailUrl(youtubeId, 'mqdefault' as any),
      ]
    : [];

  const currentYtThumb = ytThumbUrls[ytQualityIndex] || '';

  // Extract thumbnail from uploaded video if no explicit poster is provided
  useEffect(() => {
    if (isYt || posterImage) return;

    let isMounted = true;
    setIsThumbLoading(true);

    extractVideoThumbnail(url)
      .then((dataUrl) => {
        if (isMounted && dataUrl) {
          setExtractedThumbnail(dataUrl);
          setIsThumbLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setIsThumbLoading(false);
          // Native <video src={`${url}#t=0.001`} preload="metadata" /> will serve as the fallback thumbnail
        }
      });

    return () => {
      isMounted = false;
    };
  }, [url, isYt, posterImage]);

  const handlePlayClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(true);
    if (onPlayStateChange) onPlayStateChange(true);
  };

  const handleYtImageError = () => {
    if (ytQualityIndex < ytThumbUrls.length - 1) {
      setYtQualityIndex((prev) => prev + 1);
    } else {
      setThumbError(true);
    }
  };

  // 1. PLAYING STATE: YOUTUBE IFRAME
  if (isPlaying && isYt && youtubeId) {
    return (
      <div
        className={`relative w-full h-full bg-black overflow-hidden ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          src={getYouTubeEmbedUrl(youtubeId, autoPlayOnPlayClick)}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full border-0 absolute inset-0"
        />
      </div>
    );
  }

  // 2. PLAYING STATE: DIRECT UPLOADED VIDEO
  if (isPlaying && !isYt) {
    return (
      <div
        className={`relative w-full h-full bg-black overflow-hidden flex items-center justify-center ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <video
          ref={videoRef}
          src={url}
          controls
          autoPlay={autoPlayOnPlayClick}
          playsInline
          className="w-full h-full object-contain max-h-full"
        >
          브라우저가 동영상 재생을 지원하지 않습니다.
        </video>
      </div>
    );
  }

  // 3. PREVIEW / THUMBNAIL STATE
  const activePoster = posterImage || extractedThumbnail;

  return (
    <div
      className={`relative w-full h-full bg-neutral-900 overflow-hidden select-none group/video ${className}`}
    >
      {/* Background Media Preview */}
      {isYt ? (
        // YouTube Thumbnail
        !thumbError && currentYtThumb ? (
          <img
            src={currentYtThumb}
            alt={title}
            onError={handleYtImageError}
            className="w-full h-full object-cover transition-transform duration-500 group-hover/video:scale-102"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-neutral-900 to-neutral-800 text-neutral-400 p-4 text-center">
            <Film className="w-8 h-8 mb-2 text-neutral-500 stroke-[1.5]" />
            <span className="text-[11px] font-mono tracking-wider text-neutral-300">YOUTUBE VIDEO</span>
          </div>
        )
      ) : (
        // Uploaded Video (Firebase Storage)
        activePoster ? (
          <img
            src={activePoster}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover/video:scale-102"
            loading="lazy"
          />
        ) : (
          // Native Video Element rendering frame 0.001s as the natural poster
          <div className="relative w-full h-full">
            <video
              src={`${url}#t=0.001`}
              preload="metadata"
              muted
              playsInline
              className="w-full h-full object-cover pointer-events-none"
            />
            {/* Subtle overlay gradient to ensure play button contrast */}
            <div className="absolute inset-0 bg-black/20" />
          </div>
        )
      )}

      {/* Dark Subtle Vignette for button legibility */}
      <div className="absolute inset-0 bg-black/25 group-hover/video:bg-black/35 transition-colors" />

      {/* Video Platform / Type Badge (Top Right) */}
      <div className="absolute top-2.5 right-2.5 pointer-events-none">
        {isYt ? (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-mono tracking-wider font-medium uppercase bg-red-600/90 text-white rounded-xs backdrop-blur-xs shadow-xs">
            YouTube
          </span>
        ) : (
          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-mono tracking-wider font-medium uppercase bg-black/60 text-white rounded-xs backdrop-blur-xs shadow-xs">
            <Video className="w-3 h-3" />
            Video
          </span>
        )}
      </div>

      {/* Prominent Play Button (Centered) */}
      <button
        type="button"
        onClick={handlePlayClick}
        aria-label={`${title} 동영상 재생`}
        className="absolute inset-0 m-auto w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-neutral-950/80 hover:bg-neutral-950 text-white flex items-center justify-center shadow-lg transition-all duration-200 transform group-hover/video:scale-110 active:scale-95 border border-white/20 cursor-pointer z-10"
      >
        <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-white text-white ml-0.5" />
      </button>

      {/* Video Hint / Title at bottom on hover */}
      {mode === 'detail' && (
        <div className="absolute bottom-2.5 left-3 right-3 text-white/90 text-xs font-medium truncate pointer-events-none drop-shadow-md">
          {title}
        </div>
      )}
    </div>
  );
};
