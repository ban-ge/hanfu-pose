import { displayTitle } from '../library';
import { Check, Heart, Plus } from 'lucide-react';
import { useState } from 'react';
import { assetUrl, poseAngles, viewLabels, type Angle, type ReferenceItem } from '../types';
import { ImagePreview } from './ImagePreview';

type View = Angle | 'example';
type Props = {
  item: ReferenceItem;
  angle?: Angle;
  selected: boolean;
  category: string;
  favorite: boolean;
  onFavorite: () => void;
  onSelect: (angle: Angle) => void;
};

function flyToWorkbench(source: HTMLElement, imageUrl: string) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const target = [...document.querySelectorAll('a[href="#combine"]')]
    .map((link) => link.getBoundingClientRect())
    .find(({ width, height, top, bottom, left, right }) =>
      width > 0 && height > 0 && top >= 0 && bottom <= window.innerHeight &&
      left >= 0 && right <= window.innerWidth,
    );
  if (!target) return;

  const from = source.getBoundingClientRect();
  const x = from.left + from.width / 2;
  const y = from.top + from.height / 2;
  const dx = target.left + target.width / 2 - x;
  const dy = target.top + target.height / 2 - y;
  const lift = Math.min(140, Math.max(48, Math.abs(dx) * 0.23));
  const image = document.createElement("img");
  image.src = imageUrl;
  image.alt = "";
  image.setAttribute("aria-hidden", "true");
  image.className = "pointer-events-none fixed z-[9999] size-16 rounded-xl border border-white/10 bg-white object-cover shadow-lg";
  image.style.left = `${x - 32}px`;
  image.style.top = `${y - 32}px`;
  document.body.append(image);

  const frames = Array.from({ length: 21 }, (_, index) => {
    const t = index / 20;
    const translateY = dy * t - 4 * lift * t * (1 - t);
    return {
      transform: `translate(${dx * t}px, ${translateY}px) scale(${1 - 0.8 * t})`,
      opacity: Math.min(1, 4 * (1 - t)),
    };
  });
  return image.animate(frames, { duration: 530, easing: "ease-in-out" })
    .finished.catch(() => undefined).finally(() => image.remove());
}

export const ReferenceCard = ({ item, angle, selected, category, favorite, onFavorite, onSelect }: Props) => {
  const [hovered, setHovered] = useState<View | null>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const isPose = item.kind === 'pose';
  const views: View[] = isPose ? poseAngles.filter(key => item.view_files[key]) : ['front'];
  if (isPose && item.example) views.unshift('example');
  const preview = isPose ? hovered ?? angle ?? views[0] : 'front';
  const path = (view: View, full = false) => assetUrl(view === 'example'
    ? (full ? item.exampleFull ?? item.example! : item.example!)
    : item.view_files[view]!);
  const label = (view: View) => view === 'example' ? '拟拍' : viewLabels[view];
  const title = displayTitle(item);
  const openPreview = () => setZoom(views.indexOf(preview));
  return (
    <article data-selected={selected || undefined} className="reference-card flex min-w-0 flex-col rounded-[20px] bg-[#242729] p-2">
      <div className={`relative w-full overflow-hidden rounded-[14px] bg-white ${item.kind === 'head' ? 'aspect-[4/5]' : 'aspect-[9/16]'}`}>
        <button type="button" onClick={openPreview} aria-label={`放大预览${title}`} className="absolute inset-0 w-full cursor-zoom-in">
          {views.map(view => <img key={view} src={path(view)} alt={title + ' ' + label(view)} aria-hidden={preview !== view} loading="lazy"
            className={`absolute inset-0 size-full object-contain motion-safe:transition-opacity motion-safe:duration-300 ${preview === view ? 'opacity-100' : 'opacity-0'}`} />)}
        </button>
        <span className="pointer-events-none absolute left-2 top-2 rounded-md bg-neutral-800/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">{item.display_code}</span>
        <span className="pointer-events-none absolute right-2 top-2 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-800">{isPose ? label(preview) : category}</span>
        {!isPose && <button type="button" aria-label={selected ? title + '已加入参考' : '添加' + title + '正面参考图'} aria-disabled={selected}
          className="card-action card-add absolute bottom-2 left-2 flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold"
          onClick={event => { if (!selected) { onSelect('front'); void flyToWorkbench(event.currentTarget, path('front')); } }}>
          {selected ? <Check size={15} /> : <Plus size={15} />}{selected ? '已加入' : '加入参考'}
        </button>}
      </div>
      <div className="flex flex-1 flex-col gap-1 px-1.5 pt-2.5">
        <button type="button" onClick={openPreview} className="cursor-zoom-in text-left text-sm font-semibold hover:underline">{title}</button>
        <div className="mt-auto flex items-center gap-1">
          <small className="mr-auto text-xs text-[#a1a5a0]">{item.era} · {item.gender}</small>
          <button type="button" className="card-action card-icon" onClick={onFavorite} aria-label={favorite ? '取消收藏' : '收藏'} aria-pressed={favorite}><Heart size={15} fill={favorite ? 'currentColor' : 'none'} /></button>
        </div>
        {isPose && <div role="group" aria-label={title + '视角'} className="grid grid-flow-col auto-cols-[calc((100%_-_1.25rem)/6)] justify-between gap-1">
          {views.map(view => <button type="button" key={view} aria-label={view === 'example' ? 'AI 拟拍示例' : `预览${label(view)}，添加${title} · ${label(view)}`}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setHovered(view); }} onPointerLeave={() => setHovered(null)} onFocus={() => setHovered(view)} onBlur={() => setHovered(null)}
            onClick={event => {
              if (view === 'example') { setZoom(views.indexOf(view)); return; }
              onSelect(view);
              void flyToWorkbench(event.currentTarget, path(view));
            }}
            className={`group relative aspect-[2/3] min-w-0 overflow-hidden rounded-md border bg-white ${preview === view ? 'border-[#b9cb98]' : 'border-white/10'}`}>
            <img src={path(view)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pt-2 text-[10px] text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity">{label(view)}</span>
          </button>)}
        </div>}
      </div>
      {zoom !== null && <ImagePreview label={title} whiteBackground images={views.map(view => path(view, true))} index={zoom} onIndexChange={setZoom} />}
    </article>
  );
};
