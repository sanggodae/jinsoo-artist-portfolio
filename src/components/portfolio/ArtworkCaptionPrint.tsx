import React, { useMemo, useState } from 'react';
import { Artwork, SiteSettings } from '../../types';
import { X, Printer } from 'lucide-react';
import { getArtworkPrice } from '../../utils/pricing';
import { INITIAL_ARTWORKS } from '../../data/initialArtworks';

type Caption = { id: string; title: string; size: string; year: string; material: string; price: string };
const materialLabel = (m: string) => ({ Acrylic: 'Acrylic on Canvas', Oil: 'Oil on Canvas', Mixed: 'Mixed Media' }[m] || m);
const won = (n: number) => {
  const amount = Math.round(n);
  if (amount >= 10000 && amount % 10000 === 0) return `${(amount / 10000).toLocaleString('ko-KR')}만원`;
  return `${amount.toLocaleString('ko-KR')}원`;
};
const boundedMm = (raw: string, min: number, max: number) => {
  if (raw.trim() === '') return min;
  const value = Number(raw);
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
};
const PAGE_CAPACITY = 10; // A4 portrait, 2 columns × 5 fixed rows with cut gutters
const seedImageByCode = new Map(INITIAL_ARTWORKS.map((item) => [item.code, item.imageUrl]));
export const ArtworkCaptionPrint: React.FC<{ artworks: Artwork[]; settings?: SiteSettings; onClose: () => void }> = ({ artworks, settings, onClose }) => {
  const [artistName, setArtistName] = useState(settings?.artistKoreanName || '박진수');
  const [organizer, setOrganizer] = useState('');
  // Fixed default cutting layout: 10 mm outer margins and 20 mm gutters.
  // Each half/card has matching 10 mm outer and inner cutting margins.
  const [marginX, setMarginX] = useState(10);
  const [marginY, setMarginY] = useState(10);
  const [gapX, setGapX] = useState(20);
  const [gapY, setGapY] = useState(20);
  const [captions, setCaptions] = useState<Caption[]>(() => artworks.map(a => ({
    id: a.id, title: a.title, size: `${a.widthCm} × ${a.heightCm} cm`, year: String(a.year),
    material: materialLabel(a.material), price: getArtworkPrice(a, settings) === null ? '가격 문의' : won(getArtworkPrice(a, settings)!)
  })));
  const update = (id: string, key: keyof Caption, value: string) => setCaptions(p => p.map(c => c.id === id ? { ...c, [key]: value } : c));
  const selected = useMemo(() => artworks.filter(a => captions.some(c => c.id === a.id)), [artworks, captions]);
  const captionById = (id: string) => captions.find(c => c.id === id)!;
  const pages = useMemo(() => Array.from({ length: Math.ceil(selected.length / PAGE_CAPACITY) }, (_, i) => selected.slice(i * PAGE_CAPACITY, (i + 1) * PAGE_CAPACITY)), [selected]);
  const statusLabel = (a: Artwork) => a.salesStatus === 'sold' ? '판매 완료' : a.salesStatus === 'not_for_sale' ? '비매품' : '판매 중';
  return <div className="caption-print-modal fixed inset-0 z-[90] bg-black/70 overflow-y-auto p-3 sm:p-6" onClick={onClose}>
    <div className="max-w-6xl mx-auto bg-white text-neutral-900 rounded shadow-2xl" onClick={e => e.stopPropagation()}>
      <div className="no-print sticky top-0 z-10 bg-white border-b p-4 flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-lg font-semibold">작품 캡션 인쇄</h2><p className="text-xs text-neutral-500">선택 작품 {selected.length}점 · A4 세로 · 2열 × 5행 · 최대 10개 / 페이지 · 재단 여백 고정</p></div>
        <div className="flex gap-2"><button onClick={() => window.print()} className="px-4 py-2 bg-neutral-900 text-white rounded text-sm flex items-center gap-2"><Printer size={15}/> 인쇄 / PDF</button><button onClick={onClose} className="p-2 border rounded"><X size={18}/></button></div>
      </div>
      <div className="no-print p-4 grid grid-cols-2 md:grid-cols-6 gap-3 border-b bg-neutral-50">
        <label className="text-xs">작가명<input className="mt-1 w-full border rounded p-2 text-sm" value={artistName} onChange={e=>setArtistName(e.target.value)}/></label>
        <label className="text-xs">주최자명<input className="mt-1 w-full border rounded p-2 text-sm" value={organizer} onChange={e=>setOrganizer(e.target.value)} placeholder="전시 주최자"/></label>
        <label className="text-xs">좌우 바깥 여백 (mm)<input type="number" min="10" max="10" className="mt-1 w-full border rounded p-2 text-sm" value={marginX} onChange={e=>setMarginX(boundedMm(e.target.value,10,10))}/></label>
        <label className="text-xs">상하 여백 (mm)<input type="number" min="10" max="10" className="mt-1 w-full border rounded p-2 text-sm" value={marginY} onChange={e=>setMarginY(boundedMm(e.target.value,10,10))}/></label>
        <label className="text-xs">가운데 절단 여백 (mm)<input type="number" min="20" max="20" className="mt-1 w-full border rounded p-2 text-sm" value={gapX} onChange={e=>setGapX(boundedMm(e.target.value,20,20))}/></label>
        <label className="text-xs">상하 가운데 절단 여백 (mm)<input type="number" min="20" max="20" className="mt-1 w-full border rounded p-2 text-sm" value={gapY} onChange={e=>setGapY(boundedMm(e.target.value,20,20))}/></label>
      </div>
      <div className="no-print p-4 grid md:grid-cols-2 gap-3">
        {selected.map(a => { const c = captionById(a.id); return <div key={a.id} className="border rounded p-3 grid grid-cols-2 gap-2">
          <div className="col-span-2 text-xs text-neutral-500">{a.code}</div>
          <label className="text-xs col-span-2">작품 제목<input className="mt-1 w-full border rounded p-2 text-sm" value={c.title} onChange={e=>update(a.id,'title',e.target.value)}/></label>
          <label className="text-xs">크기<input className="mt-1 w-full border rounded p-2 text-sm" value={c.size} onChange={e=>update(a.id,'size',e.target.value)}/></label>
          <label className="text-xs">제작연도<input className="mt-1 w-full border rounded p-2 text-sm" value={c.year} onChange={e=>update(a.id,'year',e.target.value)}/></label>
          <label className="text-xs">재료<input className="mt-1 w-full border rounded p-2 text-sm" value={c.material} onChange={e=>update(a.id,'material',e.target.value)}/></label>
          {settings?.priceDisplayEnabled && a.salesStatus !== 'sold' && a.salesStatus !== 'not_for_sale' && <label className="text-xs">작품 가격<input className="mt-1 w-full border rounded p-2 text-sm" value={c.price} onChange={e=>update(a.id,'price',e.target.value)}/></label>}
        </div>; })}
      </div>
      <div className="caption-preview-pages">
        {selected.length === 0 ? <p className="no-print p-6 text-center text-sm text-neutral-500">선택된 작품이 없습니다.</p> : pages.map((page, pageIndex) => <section className="caption-page" key={pageIndex} style={{'--cap-margin-x':`${marginX}mm`,'--cap-margin-y':`${marginY}mm`,'--cap-gap-x':`${gapX}mm`,'--cap-gap-y':`${gapY}mm`} as React.CSSProperties}>
          <div className="caption-print-grid">{page.map(a => { const c = captionById(a.id); return <div className="caption-cell" key={a.id}>
            <div className="caption-top"><strong>{artistName}</strong><span>{organizer}</span></div>
            <div className="caption-body">
              <div className="caption-thumb-wrap">
                <img
                  className="caption-thumb"
                  src={a.imageUrl || seedImageByCode.get(a.code) || ''}
                  alt={`${c.title} 작품 썸네일`}
                  loading="eager"
                  onError={(event) => {
                    const fallback = seedImageByCode.get(a.code);
                    const image = event.currentTarget;
                    if (fallback && image.src !== new URL(fallback, window.location.href).href) image.src = fallback;
                    else image.style.visibility = 'hidden';
                  }}
                />
              </div>
              <div className="caption-info">
                <div className="caption-title">{c.title}</div>
                <div className="caption-row"><span>크기　{c.size}</span><span>제작연도　{c.year}</span></div>
                <div className="caption-row">재료　{c.material}</div>
                {settings?.priceDisplayEnabled && <div className="caption-row caption-price"><span>{statusLabel(a)}</span>{a.salesStatus !== 'sold' && a.salesStatus !== 'not_for_sale' && <strong>{c.price}</strong>}</div>}
              </div>
            </div>
          </div>; })}</div>
          <div className="caption-page-number">{pageIndex + 1} / {pages.length}</div>
        </section>)}
      </div>
      <style>{`
        .caption-preview-pages{background:#e7e7e7;padding:12px;display:flex;flex-direction:column;align-items:center;gap:12px}
        .caption-page{box-sizing:border-box;width:210mm;height:297mm;flex:none;background:#fff;padding:var(--cap-margin-y) var(--cap-margin-x);position:relative;overflow:hidden;color:#111}
        .caption-print-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(5,39.4mm);column-gap:var(--cap-gap-x);row-gap:var(--cap-gap-y);align-content:start}
        .caption-cell{box-sizing:border-box;border:1px solid #222;height:39.4mm;display:flex;flex-direction:column;font-family:'Noto Sans KR',sans-serif;font-size:8pt;color:#111;overflow:hidden;break-inside:avoid}
        .caption-top{box-sizing:border-box;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #777;padding:1.4mm 2.5mm;min-height:9mm;max-height:9mm;gap:2mm}
        .caption-top strong{font-family:'Noto Serif KR',serif;font-size:12pt;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .caption-top span{font-size:12pt;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .caption-body{display:flex;align-items:stretch;gap:2.5mm;padding:1.8mm 2.5mm;min-height:0;flex:1}
        .caption-thumb-wrap{width:19mm;min-width:19mm;height:27mm;display:flex;align-items:center;justify-content:center;background:#f7f7f7;border:1px solid #ddd;overflow:hidden}
        .caption-thumb{display:block;width:100%;height:100%;object-fit:contain}
        .caption-info{min-width:0;flex:1;display:flex;flex-direction:column;justify-content:center;overflow:hidden}
        .caption-title{text-align:left;font-family:'Noto Serif KR',serif;font-size:12pt;font-weight:600;line-height:1.15;padding:0 0 1.6mm;margin-bottom:1mm;border-bottom:1px solid #777;white-space:normal;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow-wrap:anywhere}
        .caption-row{padding:1mm 0;border-bottom:1px solid #bbb;display:flex;justify-content:space-between;align-items:center;gap:1mm;font-size:8.2pt;line-height:1.2;white-space:nowrap;overflow:hidden}
        .caption-price strong{font-size:9pt}.caption-page-number{position:absolute;bottom:2mm;right:var(--cap-margin-x);font-size:7pt;color:#888}
        @media(max-width:900px){.caption-page{transform-origin:top center;max-width:100%;height:auto;aspect-ratio:210/297}.caption-print-grid{grid-template-rows:repeat(5,15.95%);height:90%;}.caption-cell{height:100%;min-height:0}.caption-page-number{bottom:1%}}
        @media print{@page{size:A4 portrait;margin:0}html,body{width:210mm!important;margin:0!important;padding:0!important;background:#fff!important}body *{visibility:hidden!important}.caption-print-modal,.caption-print-modal *{visibility:visible!important}.caption-print-modal{position:absolute!important;inset:0!important;width:210mm!important;height:auto!important;overflow:visible!important;padding:0!important;margin:0!important;background:#fff!important}.caption-print-modal>div{width:210mm!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}.caption-preview-pages{display:block!important;padding:0!important;background:#fff!important}.caption-page{width:210mm!important;height:297mm!important;padding:var(--cap-margin-y) var(--cap-margin-x)!important;margin:0!important;overflow:hidden!important;break-after:page;page-break-after:always}.caption-page:last-child{break-after:auto;page-break-after:auto}.caption-print-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;grid-template-rows:repeat(5,39.4mm)!important;column-gap:var(--cap-gap-x)!important;row-gap:var(--cap-gap-y)!important}.caption-cell{height:39.4mm!important;break-inside:avoid;page-break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}.no-print{display:none!important}}
      `}</style>
    </div>
  </div>;
};
