import { useState } from 'react';
import { useGalleryItems } from '../hooks/useGalleryItems';
import type { GalleryCategory } from '../types/lcac';
import { filterGalleryItems } from '../utils/filters';
import { CraftPatternStrip } from '../components/CraftPatternStrip';
import { GalleryGrid } from '../components/GalleryGrid';
import { HeroSection } from '../components/HeroSection';
import { LightboxModal } from '../components/LightboxModal';

export function GalleryPage() {
  const { items, isLoading, error } = useGalleryItems();
  const [selectedCategory, setSelectedCategory] = useState<
    GalleryCategory | 'All'
  >('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const categories = [...new Set(items.map((item) => item.category))];
  const filteredItems = filterGalleryItems(items, selectedCategory);

  return (
    <div>
      <HeroSection
        kicker="Studio Wall · Craft & Creative Disciplines"
        title="Putting the craft on the wall."
        description="Illustrative photography across proposed creative disciplines—from indigo chitenje dyeing, beadwork, and woodcarving to ceramics, digital design, and courtyard performance."
        note="Illustrative Discipline Gallery: Because LCAC is still in its establishment phase, these visuals represent proposed crafts and studios rather than completed learner works."
      />

      <section className="py-12 sm:py-16 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-4">
            <div
              role="group"
              aria-label="Filter gallery by creative discipline"
              className="flex flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('All');
                  setActiveIndex(null);
                }}
                aria-pressed={selectedCategory === 'All'}
                className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
                  selectedCategory === 'All'
                    ? 'bg-[#1A2E4C] text-[#F4EFE4]'
                    : 'bg-[#FAF7F0] text-[#1F1B18] border border-[#1F1B18]/16 hover:border-[#1A2E4C]'
                }`}
              >
                All Works ({items.length})
              </button>
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    setActiveIndex(null);
                  }}
                  aria-pressed={selectedCategory === category}
                  className={`px-4 py-2 rounded-sm text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer min-h-[40px] ${
                    selectedCategory === category
                      ? 'bg-[#A8432A] text-[#F4EFE4]'
                      : 'bg-[#FAF7F0] text-[#1F1B18] border border-[#1F1B18]/16 hover:border-[#A8432A]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4">
              <p className="text-xs text-[#1F1B18]/70 tabular-nums">
                Showing {filteredItems.length} of {items.length} works
              </p>
            </div>
          </div>

          <CraftPatternStrip variant="bead-row" />

          {isLoading ? (
            <p role="status" className="p-10 rounded-sm bg-[#FAF7F0] text-center text-sm text-[#1F1B18]/75">
              Loading gallery...
            </p>
          ) : error ? (
            <p role="alert" className="p-10 rounded-sm bg-[#FAF7F0] border border-[#A8432A]/30 text-center text-sm text-[#A8432A]">
              {error}
            </p>
          ) : items.length === 0 ? (
            <p className="p-10 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 text-center text-sm text-[#1F1B18]/75">
              Gallery works will appear here once they are published.
            </p>
          ) : (
            <GalleryGrid
              items={filteredItems}
              onSelect={(idx) => setActiveIndex(idx)}
            />
          )}
        </div>
      </section>

      <LightboxModal
        items={filteredItems}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onSelectIndex={(idx) => setActiveIndex(idx)}
      />
    </div>
  );
}
