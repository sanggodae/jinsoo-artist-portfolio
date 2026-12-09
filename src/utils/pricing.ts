import { Artwork, SiteSettings } from '../types';

/** Returns a valid KRW price, or null when the artwork size cannot be priced. */
export function getArtworkPrice(artwork: Artwork, settings?: SiteSettings): number | null {
  if (typeof artwork.priceOverride === 'number' && Number.isFinite(artwork.priceOverride) && artwork.priceOverride >= 0) {
    return artwork.priceOverride;
  }
  const match = String(artwork.canvasSizeCode || '').trim().match(/^(\d{2,3})[A-Za-z]?$/);
  if (!match) return null;
  const rate = settings?.pricePerCanvasHo ?? 150000;
  if (!Number.isFinite(rate) || rate < 0) return null;
  return Number(match[1]) * rate;
}
