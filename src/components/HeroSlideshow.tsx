import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import type { ReactNode } from 'react';

const SLIDES = [
  {
    src: '/hero/prog_fashion_textiles_1795640095971.jpg',
    label: 'Fashion and textiles',
    alt: 'Illustrative fashion and textile design practice',
  },
  {
    src: '/hero/prog_leather_beadwork_1795640095942.jpg',
    label: 'Leather craft and beadwork',
    alt: 'Illustrative leather craft and beadwork',
  },
  {
    src: '/hero/prog_metal_art_1795640097184.jpg',
    label: 'Metal art',
    alt: 'Illustrative metal art practice',
  },
  {
    src: '/hero/prog_pottery_ceramics_1795640095183.jpg',
    label: 'Pottery and ceramics',
    alt: 'Illustrative pottery and ceramics',
  },
  {
    src: '/hero/prog_recycling_art_1795640096992.jpg',
    label: 'Recycling art',
    alt: 'Illustrative creative work made with reclaimed materials',
  },
];

interface HeroSlideshowProps {
  mobileTitle: ReactNode;
}

export function HeroSlideshow({ mobileTitle }: HeroSlideshowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(() =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    if (isPaused) return;

    const intervalId = window.setInterval(() => {
      setActiveIndex((index) => (index + 1) % SLIDES.length);
    }, 5000);

    return () => window.clearInterval(intervalId);
  }, [isPaused]);

  const showPrevious = () => {
    setActiveIndex((index) => (index - 1 + SLIDES.length) % SLIDES.length);
  };

  const showNext = () => {
    setActiveIndex((index) => (index + 1) % SLIDES.length);
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Illustrative creative work"
      className="relative min-h-[320px] sm:min-h-[400px] overflow-hidden rounded-2xl border border-[#272522]/12 bg-[#E7DEC9]"
    >
      {SLIDES.map((slide, index) => {
        const isActive = index === activeIndex;

        return (
          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            aria-hidden={!isActive}
            className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-1000 ease-in-out motion-reduce:transition-none ${
              isActive
                ? 'translate-x-0 scale-100 opacity-100'
                : 'translate-x-3 scale-[1.03] opacity-0'
            }`}
          />
        );
      })}

      <div className="absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-[#272522]/65 via-[#272522]/30 to-transparent px-4 pb-10 pt-5 sm:px-6 sm:pt-7 lg:hidden">
        {mobileTitle}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-[#272522]/75 to-transparent px-4 pb-4 pt-12 text-[#F2EBDD] sm:px-5">
        <div>
          <p className="text-xs font-medium tracking-wide">
            Illustrative imagery
          </p>
          <p className="mt-1 text-sm font-semibold">
            {SLIDES[activeIndex].label}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={showPrevious}
            aria-label="Previous image"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#272522]/60 transition-colors hover:bg-[#272522]/85"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => setIsPaused((paused) => !paused)}
            aria-label={isPaused ? 'Resume image rotation' : 'Pause image rotation'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#272522]/60 transition-colors hover:bg-[#272522]/85"
          >
            {isPaused ? (
              <Play className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Pause className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            onClick={showNext}
            aria-label="Next image"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#272522]/60 transition-colors hover:bg-[#272522]/85"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
