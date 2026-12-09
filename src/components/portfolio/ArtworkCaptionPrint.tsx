import React, { useMemo, useState } from 'react';
import { Artwork, SiteSettings } from '../../types';
import { X, Printer } from 'lucide-react';
import { getArtworkPrice } from '../../utils/pricing';

type Caption = { id: string; title: string; size: string; year: string; material: string; price: string };
const materialLabel = (m: string) => ({ Acrylic: 'Acrylic on Canvas', Oil: 'Oil on Canvas', Mixed: 'Mixed Media' }[m] || m);
const won = (n: number) => `${Math.round(n).toLocaleString('ko-KR')}원`;
const boundedMm = (raw: string, min: number, max: number) => {
  if (raw.trim() === '') return min;
  const value = Number(raw);
  return Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : min;
};
export const ArtworkCaptionPrint: React.FC<{ artworks: Artwork[]; settings?: SiteSettings; onClose: () => void }> = ({ artworks, settings, onClose }) => {
  const [artistName, setArtistName] = useState(settings?.artistKoreanName || '박진수');
  const [organizer, setOrganizer] = useState('');
  const [marginX, setMarginX] = useState(10);
  const [marginY, setMarginY] = useState(8);
  const [gapX, setGapX] = useState(6);
  const [gapY, setGapY] = useState(5);
  const [captions, setCaptions] = useState<Caption[]>(() => artworks.map(a => ({
    id: a.id, title: a.title, size: `${a.widthCm} × ${a.heightCm} cm`, year: String(a.year),
    material: materialLabel(a.material), price: a.salesStatus === 'sold' ? '판매 완료' : a.salesStatus === 'not_for_sale' ? '비매품' : (getArtworkPrice(a, settings) === null ? '가격 문의' : won(getArtworkPrice(a, settings)!))
  })));
  const update = (id: string, key: keyof Caption, value: string) => setCaptions(p => p.map(c => c.id === id ? { ...c, [key]: value } : c));
  const selected = useMemo(() => artworks.filter(a => captions.some(c => c.id === a.id)), [artworks, captions]);
  const captionById = (id: string) => captions.find(c => c.id === id)!;
  return <div className="caption-print-modal fixed inset-0 z-[90] bg-black/70 overflow-y-auto p-3 sm:p-6" onClick={onClose}>
    <div className="max-w-6xl mx-auto bg-white text-neutral-900 rounded shadow-2xl" onClick={e => e.stopPropagation()}>
      <div className="no-print sticky top-0 z-10 bg-white border-b p-4 flex flex-wrap items-center justify-between gap-3">
        <div><h2 className="text-lg font-semibold">작품 캡션 인쇄</h2><p className="text-xs text-neutral-500">선택 작품 {selected.length}점 · A4 세로 · 2열</p></div>
        <div className="flex gap-2"><button onClick={() => window.print()} className="px-4 py-2 bg-neutral-900 text-white rounded text-sm flex items-center gap-2"><Printer size={15}/> 인쇄 / PDF</button><button onClick={onClose} className="p-2 border rounded"><X size={18}/></button></div>
      </div>
      <div className="no-print p-4 grid grid-cols-2 md:grid-cols-6 gap-3 border-b bg-neutral-50">
        <label className="text-xs">작가명<input className="mt-1 w-full border rounded p-2 text-sm" value={artistName} onChange={e=>setArtistName(e.target.value)}/></label>
        <label className="text-xs">주최자명<input className="mt-1 w-full border rounded p-2 text-sm" value={organizer} onChange={e=>setOrganizer(e.target.value)} placeholder="전시 주최자"/></label>
        <label className="text-xs">좌우 여백 (mm)<input type="number" min="5" max="25" className="mt-1 w-full border rounded p-2 text-sm" value={marginX} onChange={e=>setMarginX(boundedMm(e.target.value,5,25))}/></label>
        <label className="text-xs">상하 여백 (mm)<input type="number" min="5" max="25" className="mt-1 w-full border rounded p-2 text-sm" value={marginY} onChange={e=>setMarginY(boundedMm(e.target.value,5,25))}/></label>
        <label className="text-xs">좌우 간격 (mm)<input type="number" min="0" max="20" className="mt-1 w-full border rounded p-2 text-sm" value={gapX} onChange={e=>setGapX(boundedMm(e.target.value,0,20))}/></label>
        <label className="text-xs">상하 간격 (mm)<input type="number" min="0" max="20" className="mt-1 w-full border rounded p-2 text-sm" value={gapY} onChange={e=>setGapY(boundedMm(e.target.value,0,20))}/></label>
      </div>
      <div className="no-print p-4 grid md:grid-cols-2 gap-3">
        {selected.map(a => { const c = captionById(a.id); return <div key={a.id} className="border rounded p-3 grid grid-cols-2 gap-2">
          <div className="col-span-2 text-xs text-neutral-500">{a.code}</div>
          <label className="text-xs col-span-2">작품 제목<input className="mt-1 w-full border rounded p-2 text-sm" value={c.title} onChange={e=>update(a.id,'title',e.target.value)}/></label>
          <label className="text-xs">크기<input className="mt-1 w-full border rounded p-2 text-sm" value={c.size} onChange={e=>update(a.id,'size',e.target.value)}/></label>
          <label className="text-xs">제작연도<input className="mt-1 w-full border rounded p-2 text-sm" value={c.year} onChange={e=>update(a.id,'year',e.target.value)}/></label>
          <label className="text-xs">재료<input className="mt-1 w-full border rounded p-2 text-sm" value={c.material} onChange={e=>update(a.id,'material',e.target.value)}/></label>
          {settings?.priceDisplayEnabled && <label className="text-xs">작품 가격<input className="mt-1 w-full border rounded p-2 text-sm" value={c.price} onChange={e=>update(a.id,'price',e.target.value)}/></label>}
        </div>; })}
      </div>
      <div className="caption-print-root" style={{'--cap-margin-x':`${marginX}mm`,'--cap-margin-y':`${marginY}mm`,'--cap-gap-x':`${gapX}mm`,'--cap-gap-y':`${gapY}mm`} as React.CSSProperties}>
        <div className="caption-print-grid">{selected.length === 0 ? <p className="no-print p-6 text-center text-sm text-neutral-500">선택된 작품이 없습니다.</p> : selected.map(a => { const c = captionById(a.id); return <div className="caption-cell" key={a.id}>
          <div className="caption-top"><span>{artistName}</span><span>{organizer}</span></div>
          <div className="caption-title">{c.title}</div>
          <div className="caption-row"><span>크기　{c.size}</span><span>제작연도　{c.year}</span></div>
          <div className="caption-row">재료　{c.material}</div>
          {settings?.priceDisplayEnabled && <div className="caption-row">작품 가격　{c.price}</div>}
        </div>; })}</div>
      </div>
      <style>{`
        .caption-print-root{box-sizing:border-box;width:100%;padding:var(--cap-margin-y) var(--cap-margin-x);background:#fff}.caption-print-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:var(--cap-gap-x);row-gap:var(--cap-gap-y)}.caption-cell{box-sizing:border-box;border:1px solid #222;min-height:43mm;display:flex;flex-direction:column;font-family:'Noto Sans KR',sans-serif;font-size:10pt;color:#111;break-inside:avoid}.caption-top{display:flex;justify-content:space-between;border-bottom:1px solid #777;padding:2.5mm 3mm;font-size:8.5pt}.caption-title{text-align:center;font-family:'Noto Serif KR',serif;font-size:13pt;padding:3mm 2mm;border-bottom:1px solid #777;min-height:12mm;display:flex;align-items:center;justify-content:center}.caption-row{padding:2mm 3mm;border-bottom:1px solid #bbb;display:flex;gap:4mm;min-height:8mm}.caption-row:last-child{border-bottom:0}@media print{@page{size:A4 portrait;margin:0}html,body{width:210mm!important;min-height:297mm!important;margin:0!important;padding:0!important;background:#fff!important}body *{visibility:hidden!important}.caption-print-modal,.caption-print-modal *{visibility:visible!important}.caption-print-modal{position:absolute!important;inset:0!important;width:210mm!important;min-height:297mm!important;height:auto!important;overflow:visible!important;padding:0!important;margin:0!important;background:#fff!important}.caption-print-modal>div{width:210mm!important;max-width:none!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;box-shadow:none!important}.caption-print-root{padding:var(--cap-margin-y) var(--cap-margin-x)!important;background:#fff!important}.caption-print-grid{column-gap:var(--cap-gap-x)!important;row-gap:var(--cap-gap-y)!important}.caption-cell{break-inside:avoid;page-break-inside:avoid;-webkit-print-color-adjust:exact;print-color-adjust:exact}.no-print{display:none!important}}
      `}</style>
    </div>
  </div>;
};
