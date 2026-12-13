import { Tooltip } from '@heroui/react';
import { useRef, useState } from 'react';

function NewBadge() {
  return (
    <span title="本次上新" className="mr-1.5 shrink-0">
      <svg
        role="img"
        aria-label="NEW · 本次上新"
        viewBox="0 0 56 22"
        width="56"
        height="22"
        className="overflow-hidden rounded-md bg-linear-to-br from-[#9632e7] to-[#5431cf]"
      >
        <path className="atlas-badge-glint" fill="#fff" opacity=".35" d="M-12 0h8l-8 22h-8z" />
        <path className="atlas-badge-star" fill="#fff273" d="M10 4Q11 11 17 12Q11 13 10 20Q9 13 3 12Q9 11 10 4" />
        <path fill="white" d="m16 2 1 3 3 1-3 1-1 3-1-3-3-1 3-1z" />
        <text x="21" y="15.5" textLength="30" lengthAdjust="spacingAndGlyphs" fill="white" fontSize="12.5" fontWeight="900" fontStyle="italic">
          NEW
        </text>
      </svg>
    </span>
  );
}

export function CardTitle({ title, isNew, onPreview }: { title: string; isNew?: boolean; onPreview: () => void }) {
  const text = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <strong>
      <Tooltip delay={200} closeDelay={0} isOpen={open} onOpenChange={(next) => {
        const label = text.current;
        setOpen(next && !!label && label.scrollWidth > label.clientWidth);
      }}>
        <Tooltip.Trigger<"button">
          render={(props) => <button {...props} type="button" />}
          className="flex h-[22px] w-full cursor-zoom-in items-center text-left text-sm font-semibold"
          onClick={onPreview}
        >
          {isNew && <NewBadge />}
          <span ref={text} className="min-w-0 truncate hover:underline">{title}</span>
        </Tooltip.Trigger>
        <Tooltip.Content placement="top" showArrow className="max-w-[min(20rem,90vw)] rounded-xl bg-white px-3 py-2 text-neutral-900 shadow-lg [--overlay:white]">
          <Tooltip.Arrow />
          {title}
        </Tooltip.Content>
      </Tooltip>
    </strong>
  );
}
