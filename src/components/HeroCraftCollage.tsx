import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import type { Programme } from '../types/lcac';
import { EditorialImage } from './EditorialImage';
import { Button } from './Button';

interface HeroCraftCollageProps {
  onNavigate: (path: string) => void;
  musicProgramme?: Pick<Programme, 'image' | 'imageAlt'>;
  fashionProgramme?: Pick<Programme, 'image' | 'imageAlt'>;
}

export function HeroCraftCollage({
  onNavigate,
  musicProgramme,
  fashionProgramme,
}: HeroCraftCollageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const printOneRef = useRef<HTMLDivElement>(null);
  const printTwoRef = useRef<HTMLDivElement>(null);
  const printThreeRef = useRef<HTMLDivElement>(null);
  const printFourRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateShift = () => {
      rafId = 0;
      const stage = stageRef.current;
      if (!stage) return;
      const rect = stage.getBoundingClientRect();
      const progress = Math.max(-1, Math.min(1, -rect.top / 700));

      if (printOneRef.current) {
        printOneRef.current.style.transform = `translate3d(0, ${progress * -14}px, 0) rotate(-1.6deg)`;
      }
      if (printTwoRef.current) {
        printTwoRef.current.style.transform = `translate3d(0, ${progress * 20}px, 0) rotate(2.4deg)`;
      }
      if (printThreeRef.current) {
        printThreeRef.current.style.transform = `translate3d(0, ${progress * -22}px, 0) rotate(-2.2deg)`;
      }
      if (printFourRef.current) {
        printFourRef.current.style.transform = `translate3d(0, ${progress * 12}px, 0) rotate(1.5deg)`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateShift);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative overflow-hidden bg-[#F4EFE4] craft-grain border-b border-[#1F1B18]/12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-16">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">
          {/* Overlapping Editorial Headline & Quiet Sign */}
          <div className="order-2 lg:order-2 lg:col-span-6 lg:col-start-1 lg:row-start-1 relative z-20 lg:pr-8 -mt-20 sm:-mt-28 lg:mt-0">
            <div className="bg-[#F4EFE4]/92 backdrop-blur-sm border border-[#1F1B18]/10 p-5 sm:p-7 lg:p-8 shadow-[0_18px_45px_rgba(31,27,24,0.08)]">
              <p className="font-hand text-xl sm:text-2xl text-[#A8432A] mb-1.5">
                Mtandire Township · Lilongwe
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-[4.15rem] font-semibold leading-[0.98] tracking-tight text-[#1F1B18]">
                Where Creativity Becomes Opportunity.
              </h1>

              <svg
                viewBox="0 0 280 18"
                className="mt-3 w-52 sm:w-64 h-4 text-[#E09F3E]"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M3 12C58 4 148 3 276 9"
                  stroke="#E09F3E"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
                <path
                  d="M14 15C74 11 164 10 245 14"
                  stroke="#A8432A"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>

              <p className="mt-4 max-w-xl text-base sm:text-[1.02rem] text-[#1F1B18]/85 leading-[1.68]">
                Lilongwe Centre for Arts and Craft (LCAC) is a proposed community creative skills
                centre for young people aged 15–35—bringing practical studio craft,
                entrepreneurship, and Malawian heritage together.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button
                  href="/programmes"
                  onNavigate={onNavigate}
                  variant="primary"
                  size="lg"
                >
                  Explore Programmes
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button
                  href="/contact?type=Programme%20enquiry"
                  onNavigate={onNavigate}
                  variant="outline"
                  size="lg"
                >
                  Ask About Programmes
                </Button>
              </div>

              <p className="mt-4 text-xs text-[#1F1B18]/65">
                Proposed community institution in planning · Illustrative craft images shown until local studio photos are captured.
              </p>
            </div>
          </div>

          {/* Craft Collage occupying the major visual field */}
          <div className="order-1 lg:order-1 lg:col-span-8 lg:col-start-5 lg:row-start-1 relative z-10">
            <div className="hero-print-grid grid grid-cols-12 gap-3 sm:gap-5 items-start">
              {/* Primary large craft print: fashion and textiles */}
              <div
                ref={printOneRef}
                style={{ transform: 'rotate(-1.6deg)' }}
                className="hero-print-float col-span-7 relative bg-[#FAF7F0] p-2 sm:p-2.5 shadow-[0_14px_34px_rgba(26,46,76,0.14)] border border-[#1F1B18]/12 transition-transform duration-200 will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-5 bg-[#E9DFCB]/90 border border-[#1F1B18]/15 -rotate-2 z-10"
                />
                <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                  {fashionProgramme ? (
                    <EditorialImage
                      src={fashionProgramme.image}
                      alt={fashionProgramme.imageAlt}
                      loading="eager"
                      containerClassName="w-full h-full"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label="Fashion and Textile Design programme image unavailable"
                      className="w-full h-full flex items-center justify-center p-4 text-center font-serif text-lg text-[#1A2E4C]"
                    >
                      Fashion &amp; Textiles
                    </div>
                  )}
                </div>
                <p className="mt-1.5 px-1 font-hand text-base sm:text-lg text-[#1A2E4C] leading-none">
                  fashion &amp; textiles
                </p>
              </div>

              {/* Upper right pinned print: leather and beadwork */}
              <div
                ref={printTwoRef}
                style={{ transform: 'rotate(2.4deg)' }}
                className="hero-print-float col-span-5 mt-3 sm:mt-6 relative bg-[#FAF7F0] p-2 sm:p-2.5 shadow-[0_12px_28px_rgba(31,27,24,0.14)] border border-[#1F1B18]/12 transition-transform duration-200 will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2 right-5 w-3.5 h-3.5 rounded-full bg-[#A8432A] ring-2 ring-[#FAF7F0] shadow-sm z-10"
                />
                <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                  <img
                    src="/hero/prog_leather_beadwork_1795640095942.jpg"
                    alt="Leatherwork, beadwork and handmade accessories arranged in a studio"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-1.5 px-1 font-hand text-base sm:text-lg text-[#86331F] leading-none">
                  leather &amp; beadwork
                </p>
              </div>

              {/* Lower-mid print: music and performance */}
              <div
                ref={printThreeRef}
                style={{ transform: 'rotate(-2.2deg)' }}
                className="hero-print-float col-span-6 col-start-2 mt-2 sm:-mt-5 relative z-10 bg-[#FAF7F0] p-2 sm:p-2.5 shadow-[0_16px_36px_rgba(31,27,24,0.16)] border border-[#1F1B18]/12 transition-transform duration-200 will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2.5 left-6 w-12 h-4 bg-[#E09F3E]/45 border border-[#1F1B18]/15 rotate-3 z-10"
                />
                <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                  {musicProgramme ? (
                    <EditorialImage
                      src={musicProgramme.image}
                      alt={musicProgramme.imageAlt}
                      loading="eager"
                      containerClassName="w-full h-full"
                    />
                  ) : (
                    <div
                      role="img"
                      aria-label="Music and performance programme image unavailable"
                      className="w-full h-full flex items-center justify-center p-4 text-center font-serif text-lg text-[#1A2E4C]"
                    >
                      Music &amp; Performance
                    </div>
                  )}
                </div>
                <p className="mt-1.5 px-1 font-hand text-base sm:text-lg text-[#1F1B18] leading-none">
                  music &amp; performance
                </p>
              </div>

              {/* Lower-right print: recycled craft design */}
              <div
                ref={printFourRef}
                style={{ transform: 'rotate(1.5deg)' }}
                className="hero-print-float col-span-5 mt-1 sm:-mt-3 relative bg-[#FAF7F0] p-2 sm:p-2.5 shadow-[0_12px_28px_rgba(31,27,24,0.14)] border border-[#1F1B18]/12 transition-transform duration-200 will-change-transform"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-2 left-5 w-3.5 h-3.5 rounded-full bg-[#254D8F] ring-2 ring-[#FAF7F0] shadow-sm z-10"
                />
                <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                  <img
                    src="/hero/prog_recycling_art_1795640096992.jpg"
                    alt="Recycled craft materials and handmade furniture in a creative studio"
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="mt-1.5 px-1 font-hand text-base sm:text-lg text-[#2D6A4F] leading-none">
                  recycling &amp; craft design
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
