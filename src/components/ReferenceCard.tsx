import { displayTitle } from '../library';
import { Check, Heart, Plus } from 'lucide-react';
import { useState } from 'react';
import { assetUrl, poseAngles, viewLabels, type Angle, type Colorway, type ReferenceItem } from '../types';
import { CardTitle } from './CardTitle';
import { ImagePreview } from './ImagePreview';

type View = Angle | 'example';
type Props = {
  item: ReferenceItem;
  angle?: Angle;
  selected: boolean;
  selectedColor?: string;
  selectedAngle?: Angle;
  category: string;
  favorite: boolean;
  onFavorite: () => void;
  onSelect: (angle: Angle, colorway?: Colorway) => void;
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

function ColorPreview({ src, alt }: { src: string; alt: string }) {
  const [ready, setReady] = useState(src);
  return <>{(src === ready ? [ready] : [ready, src]).map(url =>
    <img key={url} src={url} alt={url === src ? alt : ''} loading={url === ready ? "lazy" : "eager"}
      className="absolute inset-0 size-full object-contain"
      style={{ opacity: url === ready ? 1 : 0 }}
      onLoad={() => { if (url !== ready) setReady(url); }} />
  )}</>;
}

export const ReferenceCard = ({ item, angle, selected, selectedColor, selectedAngle, category, favorite, onFavorite, onSelect }: Props) => {
  const [previewedIndex, setPreviewedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState<number | null>(null);
  const isPose = item.kind === 'pose';
  const isGarment = item.kind === 'costume';
  const views: View[] = isPose ? poseAngles.filter(key => item.view_files[key]) : ['front'];
  if (isPose && item.example) views.unshift('example');
  const options = item.colorways?.map(colorway => ({
    view: 'front' as View, label: colorway.label, image: colorway.image,
    thumbnail: colorway.thumbnail, full: colorway.image, colorway,
  })) ?? views.map(view => {
    const full = view === 'example' ? item.exampleFull ?? item.example! : item.view_files[view]!;
    const angleImage = isPose && view !== 'example';
    const image = view === 'example' ? item.example! : angleImage ? full.replace(/\.jpg$/, '-preview.jpg') : full;
    return { view, label: view === 'example' ? '拟拍' : viewLabels[view], image,
      thumbnail: angleImage ? full.replace(/\.jpg$/, '-thumb.jpg') : image, full, colorway: undefined };
  });
  const defaultIndex = item.colorways
    ? options.findIndex(option => selected && option.image === selectedColor)
    : views.indexOf(angle ?? (isPose && selected ? selectedAngle : undefined) ?? views[0]);
  const preview = previewedIndex ?? Math.max(0, defaultIndex);
  const active = options[preview];
  const title = displayTitle(item);
  const openPreview = () => setZoom(preview);
  return (
    <article data-selected={selected || undefined} className="reference-card flex min-w-0 flex-col rounded-[20px] bg-[#242729] p-2">
      <div className={`relative w-full overflow-hidden rounded-[14px] bg-white ${item.kind === 'head' ? 'aspect-[4/5]' : 'aspect-[9/16]'}`}>
        <button type="button" onClick={openPreview} aria-label={`放大预览${title}`} className="absolute inset-0 w-full cursor-zoom-in">
          {options.length > 1 ? <ColorPreview src={assetUrl(active.image)} alt={title + ' ' + active.label} /> : <img src={assetUrl(active.image)} alt={title + ' ' + active.label} loading="lazy" className="absolute inset-0 size-full object-contain" />}
        </button>
        <span className="pointer-events-none absolute left-2 top-2 rounded-md bg-neutral-800/85 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">{item.display_code}</span>
        <span className="pointer-events-none absolute right-2 top-2 rounded-md bg-white/95 px-1.5 py-0.5 text-[10px] font-semibold text-neutral-800">{isPose || item.colorways ? active.label : category}</span>
        {item.kind === 'head' && !item.colorways && <button type="button" aria-label={selected ? title + '已加入参考' : '添加' + title + '正面参考图'} aria-disabled={selected}
          className="card-action card-add absolute bottom-2 left-2 flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold"
          onClick={event => { if (!selected) { onSelect('front'); void flyToWorkbench(event.currentTarget, assetUrl(active.image)); } }}>
          {selected ? <Check size={15} /> : <Plus size={15} />}{selected ? '已加入' : '加入参考'}
        </button>}
      </div>
      <div className="flex flex-1 flex-col gap-1 px-1.5 pt-2.5">
        <CardTitle title={title} isNew={item.isNew} onPreview={openPreview} />
        <div className="mt-auto flex items-center gap-1">
          <small className="mr-auto text-xs text-[#a1a5a0]">{item.era} · {item.gender}</small>
          <button type="button" className="card-action card-icon" onClick={onFavorite} aria-label={favorite ? '取消收藏' : '收藏'} aria-pressed={favorite}><Heart size={15} fill={favorite ? 'currentColor' : 'none'} /></button>
        </div>
        {item.kind !== 'head' && <div role="group" aria-label={title + (isPose ? '视角' : '配色')} className="grid grid-cols-6 justify-start gap-1">
          {options.map((option, index) => {
            const added = selected && (isPose ? selectedAngle === option.view : !option.colorway || selectedColor === option.image);
            return <button type="button" key={option.image} title={isGarment ? `${added ? "已加入参考" : "加入参考"} · ${option.label}` : option.label}
            aria-label={option.view === 'example' ? 'AI 拟拍示例' : `预览${option.label}，添加${title} · ${option.label}`}
            data-garment-thumb={isGarment || undefined}
            aria-pressed={option.view === 'example' ? undefined : added}
            onPointerEnter={event => { if (event.pointerType === 'mouse') setPreviewedIndex(index); }}
            onFocus={() => setPreviewedIndex(index)}
            onClick={event => {
              if (option.view === 'example') { setZoom(index); return; }
              onSelect(option.view, option.colorway);
              void flyToWorkbench(event.currentTarget, assetUrl(option.thumbnail));
            }}
            className={`group relative aspect-[2/3] min-w-0 overflow-hidden rounded-md border bg-white ${preview === index ? 'border-[#b9cb98]' : 'border-white/10'}`}>
            <img src={assetUrl(option.thumbnail)} alt="" loading="lazy" className="absolute inset-0 size-full object-cover" />
            {isGarment || added ? <span aria-hidden="true" className="garment-thumb-icon pointer-events-none grid h-4 place-items-center">
              {added ? <Check size={12} /> : <Plus size={12} />}
            </span> : <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent pt-2 text-[10px] text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 motion-safe:transition-opacity">{option.label}</span>}
          </button>;
          })}
        </div>}
      </div>
      {zoom !== null && <ImagePreview label={title} whiteBackground images={options.map(option => assetUrl(option.full))} index={zoom} onIndexChange={setZoom} />}
    </article>
  );
};
