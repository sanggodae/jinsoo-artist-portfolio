import { CVSection } from '../types';

/**
 * Accept only the known artist CV dataset when hydrating from remote storage.
 * This is a display/cache guard; it never mutates or deletes Firestore records.
 */
export function hasVerifiedArtistCv(sections: CVSection[] | null | undefined): boolean {
  if (!Array.isArray(sections)) return false;
  const items = sections.flatMap((section) => Array.isArray(section.items) ? section.items : []);
  const hasHongikEducation = items.some((item: any) =>
    String(item.title || '').includes('홍익대학교') && String(item.title || '').includes('회화과')
  );
  const hasVerifiedExhibition = items.some((item: any) =>
    String(item.title || '').includes('To HeteroTopia') ||
    String(item.title || '').includes('헤테로토피아를 찾아서')
  );
  return hasHongikEducation && hasVerifiedExhibition;
}
