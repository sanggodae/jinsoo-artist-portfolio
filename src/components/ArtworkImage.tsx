import React, { useEffect, useState } from 'react';
import type { Artwork } from '../types';
import { INITIAL_ARTWORKS } from '../data/initialArtworks';

type ArtworkImageProps = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  artwork: Pick<Artwork, 'imageUrl' | 'code'>;
};

/**
 * Displays the saved artwork image URL first. If the remote Storage URL is
 * unavailable, falls back to the matching bundled public image (/artworks/01.jpg…33.jpg).
 * The fallback is read-only and never changes Firestore or artwork metadata.
 */
export const ArtworkImage: React.FC<ArtworkImageProps> = ({ artwork, onError, ...imgProps }) => {
  const [useLocalFallback, setUseLocalFallback] = useState(false);
  const remoteSrc = artwork.imageUrl || '';
  // Match by the stable catalogue code, not displayOrder: Firestore records
  // can contain duplicate or edited displayOrder values.
  const bundledArtwork = INITIAL_ARTWORKS.find((item) => item.code === artwork.code);
  const localFallbackSrc = bundledArtwork?.imageUrl?.startsWith('/artworks/')
    ? bundledArtwork.imageUrl
    : '';

  useEffect(() => {
    setUseLocalFallback(false);
  }, [remoteSrc, artwork.code]);

  // An empty remote URL does not reliably fire img.onerror in every browser.
  // Select the bundled image immediately when no remote URL is stored.
  const shouldUseLocalFallback = useLocalFallback || !remoteSrc.trim();
  const currentSrc = shouldUseLocalFallback ? localFallbackSrc : remoteSrc;

  return (
    <img
      {...imgProps}
      src={currentSrc}
      onError={(event) => {
        if (!shouldUseLocalFallback && localFallbackSrc && remoteSrc !== localFallbackSrc) {
          setUseLocalFallback(true);
          return;
        }
        onError?.(event);
      }}
    />
  );
};
