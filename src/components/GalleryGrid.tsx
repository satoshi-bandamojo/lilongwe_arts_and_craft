import { Maximize2 } from 'lucide-react';
import type { GalleryItem } from '../types/lcac';
import { EditorialImage } from './EditorialImage';

interface GalleryGridProps {
  items: GalleryItem[];
  onSelect: (index: number) => void;
  variedLayout?: boolean;
}

export function GalleryGrid({
  items,
  onSelect,
  variedLayout = true,
}: GalleryGridProps) {
  if (items.length === 0) {
    return (
      <div className="p-10 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 text-center">
        <p className="font-serif text-xl text-[#1F1B18]">
          No illustrative works in this category yet.
        </p>
        <p className="mt-2 text-sm text-[#1F1B18]/70">
          Select another discipline filter to explore LCAC’s planned creative areas.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {items.map((item, idx) => {
        const spanClass =
          variedLayout && item.aspect === 'wide'
            ? 'sm:col-span-2 lg:col-span-2'
            : '';
        const heightClass =
          variedLayout && item.aspect === 'wide'
            ? 'aspect-[16/9]'
            : 'aspect-[4/3]';
        const tiltClass =
          idx % 3 === 0
            ? 'md:-rotate-[0.7deg]'
            : idx % 3 === 1
              ? 'md:rotate-[0.6deg]'
              : 'md:-rotate-[0.4deg]';

        return (
          <article
            key={item.id}
            className={`group flex flex-col bg-[#FAF7F0] p-2.5 sm:p-3 border border-[#1F1B18]/14 shadow-[0_8px_24px_rgba(31,27,24,0.07)] transition-transform duration-200 ${tiltClass} hover:rotate-0 ${spanClass}`}
          >
            <button
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`Enlarge ${item.title} (${item.category})`}
              className={`relative w-full ${heightClass} overflow-hidden bg-[#E9DFCB] text-left cursor-pointer`}
            >
              <EditorialImage
                src={item.image}
                alt={item.imageAlt}
                containerClassName="w-full h-full"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#1A2E4C]/88 text-[#F4EFE4] text-xs font-medium opacity-90 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Inspect</span>
              </span>
            </button>

            <div className="pt-3.5 pb-1.5 px-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-hand text-lg text-[#A8432A] leading-none">
                  {item.category}
                </p>
                <span className="text-[11px] text-[#1F1B18]/55 shrink-0">
                  Illustrative visual
                </span>
              </div>
              <h3 className="mt-1 font-serif text-lg font-semibold text-[#1F1B18] leading-snug">
                {item.title}
              </h3>
              <p className="mt-1 text-xs text-[#1F1B18]/75 leading-relaxed">
                {item.caption}
              </p>
            </div>
          </article>
        );
      })}
    </div>
  );
}
