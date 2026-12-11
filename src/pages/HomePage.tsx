import { ArrowRight, BriefcaseBusiness, Palette } from 'lucide-react';
import { BEYOND_SKILLS_PILLARS } from '../data/site';
import { useGalleryItems } from '../hooks/useGalleryItems';
import { useProgrammes } from '../hooks/useProgrammes';
import { buildProgrammePath } from '../utils/router';
import { Button } from '../components/Button';
import { CraftPatternStrip } from '../components/CraftPatternStrip';
import { EditorialImage } from '../components/EditorialImage';
import { HeroCraftCollage } from '../components/HeroCraftCollage';
import { ImpactStats } from '../components/ImpactStats';
import { SectionHeading } from '../components/SectionHeading';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { programmes, isLoading: programmesLoading, error: programmesError } = useProgrammes();
  const {
    items: galleryItems,
    isLoading: galleryLoading,
    error: galleryError,
  } = useGalleryItems();
  const featuredProgrammes = programmes.slice(0, 4);
  const featuredGalleryItems = galleryItems.slice(0, 4);
  const firstProgramme = programmes.find(
    (programme) => programme.slug === 'pottery-and-ceramics'
  );
  const secondProgramme = programmes.find(
    (programme) => programme.slug === 'videography'
  );
  const musicProgramme = programmes.find(
    (programme) => programme.slug === 'music-and-performing-arts'
  );
  const fashionProgramme = programmes.find(
    (programme) => programme.slug === 'fashion-and-textile-design'
  );

  return (
    <div>
      {/* Hero Craft Collage — scroll-reactive studio centrepiece */}
      <HeroCraftCollage
        onNavigate={onNavigate}
        musicProgramme={musicProgramme}
        fashionProgramme={fashionProgramme}
      />

      {/* 1. Who We Are — immediately after hero, paired heritage & youth craft diptych */}
      <section className="py-22 sm:py-28 lg:py-32 bg-[#FAF7F0] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                kicker="Who We Are"
                title="A proposed creative home for Mtandire’s young makers"
              />
              <div className="pt-2">
                <a
                  href="/about"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onNavigate('/about');
                    }
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#A8432A] hover:text-[#86331F] transition-colors"
                >
                  <span>About LCAC &amp; our institutional vision</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 sm:gap-7 items-start">
                <figure className="sm:col-span-6 relative bg-[#FAF7F0] p-2.5 sm:p-3 border border-[#1F1B18]/14 shadow-[0_14px_32px_rgba(31,27,24,0.08)] md:-rotate-[1.2deg]">
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -top-2.5 left-8 w-14 h-4 bg-[#E9DFCB]/90 border border-[#1F1B18]/15 -rotate-2 z-10"
                  />
                  <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                    {firstProgramme ? (
                      <EditorialImage
                        src={firstProgramme.image}
                        alt={firstProgramme.imageAlt}
                        containerClassName="w-full h-full"
                      />
                    ) : (
                      <div role="img" aria-label="Programme image unavailable" className="w-full h-full flex items-center justify-center p-5 text-center text-sm text-[#1F1B18]/70">
                        {programmesError ?? (programmesLoading ? 'Loading programme image...' : 'Programme image unavailable.')}
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-2.5 px-1 flex items-baseline justify-between gap-2">
                    <span className="font-hand text-lg text-[#1A2E4C]">
                      {firstProgramme?.title ?? 'Craft heritage'}
                    </span>
                    <span className="text-[11px] text-[#1F1B18]/55">
                      Illustrative craft image
                    </span>
                  </figcaption>
                </figure>

                <figure className="sm:col-span-6 sm:mt-10 relative bg-[#FAF7F0] p-2.5 sm:p-3 border border-[#1F1B18]/14 shadow-[0_14px_32px_rgba(31,27,24,0.09)] md:rotate-[1.3deg]">
                  <span
                    aria-hidden="true"
                    className="hidden sm:block absolute -top-2 right-6 w-3.5 h-3.5 rounded-full bg-[#A8432A] ring-2 ring-[#FAF7F0] shadow-sm z-10"
                  />
                  <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                    {secondProgramme ? (
                      <EditorialImage
                        src="/hero/videography.jpg"
                        alt="Videography studio setup with cameras and production equipment"
                        containerClassName="w-full h-full"
                      />
                    ) : (
                      <div role="img" aria-label="Programme image unavailable" className="w-full h-full flex items-center justify-center p-5 text-center text-sm text-[#1F1B18]/70">
                        {programmesError ?? (programmesLoading ? 'Loading programme image...' : 'Programme image unavailable.')}
                      </div>
                    )}
                  </div>
                  <figcaption className="mt-2.5 px-1 flex items-baseline justify-between gap-2">
                    <span className="font-hand text-lg text-[#A8432A]">
                      {secondProgramme?.title ?? 'Creative disciplines'}
                    </span>
                    <span className="text-[11px] text-[#1F1B18]/55">
                      Illustrative studio image
                    </span>
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#F4EFE4] py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <CraftPatternStrip variant="bead-row" />
        </div>
      </div>

      {/* 2. Programmes — Curated 4 disciplines preview, full directory under /programmes */}
      <section className="py-20 sm:py-28 lg:py-32 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-14">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              kicker="Proposed Training Framework"
              title="Explore featured disciplines"
              description="A glimpse into LCAC’s proposed programmes across traditional craft, fashion, digital media, and performing arts."
            />
            <div className="shrink-0">
              <Button
                href="/programmes"
                onNavigate={onNavigate}
                variant="outline"
                size="md"
              >
                Explore all programmes
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div
            data-testid="home-disciplines-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7"
          >
            {featuredProgrammes.map((programme, index) => {
              const detailPath = buildProgrammePath(programme.slug);
              const tiltClass =
                index % 2 === 0 ? 'md:-rotate-[0.6deg]' : 'md:rotate-[0.6deg]';

              return (
                <a
                  key={programme.id}
                  href={detailPath}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onNavigate(detailPath);
                    }
                  }}
                  className={`group block bg-[#FAF7F0] p-2 sm:p-2.5 border border-[#1F1B18]/13 shadow-[0_8px_22px_rgba(31,27,24,0.06)] transition-transform duration-200 ${tiltClass} hover:rotate-0 hover:border-[#1A2E4C]/50`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                    <EditorialImage
                      src={programme.image}
                      alt={programme.imageAlt}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-2.5 pb-1 px-1 flex items-baseline justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="font-serif text-base sm:text-lg font-semibold text-[#1F1B18] group-hover:text-[#1A2E4C] leading-snug truncate">
                        {programme.title}
                      </h3>
                      <p className="text-xs text-[#1F1B18]/60 truncate">
                        {programme.categoryGroup}
                      </p>
                    </div>
                    <span className="font-serif text-xs text-[#A8432A] tabular-nums shrink-0">
                      {String(programmes.findIndex((item) => item.slug === programme.slug) + 1).padStart(2, '0')}
                    </span>
                  </div>
                </a>
              );
            })}
            {!programmesLoading && programmesError && (
              <p role="alert" className="sm:col-span-2 lg:col-span-4 p-6 text-center text-sm text-[#A8432A]">
                {programmesError}
              </p>
            )}
            {!programmesLoading && !programmesError && programmes.length === 0 && (
              <p className="sm:col-span-2 lg:col-span-4 p-6 text-center text-sm text-[#1F1B18]/70">
                Published programme information will appear here.
              </p>
            )}
            {!programmesLoading && !programmesError && programmes.length > 0 && featuredProgrammes.length === 0 && (
              <p className="sm:col-span-2 lg:col-span-4 p-6 text-center text-sm text-[#1F1B18]/70">
                No featured programmes are currently available.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 3. Studio Wall Preview — spacious craft imagery carrying the experience */}
      <section className="relative bg-[#FAF7F0] border-b border-[#1F1B18]/12 overflow-hidden">
        <CraftPatternStrip variant="chitenje-flow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-22 sm:py-28 lg:py-32 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <SectionHeading
              kicker="Studio Gallery"
              title="Materials, hands and courtyard rhythm"
              description="Illustrative craft and studio studies from across Malawi’s material traditions."
            />
            <div className="shrink-0">
              <Button
                href="/gallery"
                onNavigate={onNavigate}
                variant="outline"
                size="md"
              >
                Open gallery
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 items-start">
            {featuredGalleryItems.map((item, idx) => {
              const tilt =
                idx % 2 === 0 ? 'md:-rotate-[0.9deg]' : 'md:rotate-[0.9deg]';
              const step = idx % 2 === 1 ? 'lg:mt-7' : '';
              return (
                <a
                  key={item.id}
                  href="/gallery"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onNavigate('/gallery');
                    }
                  }}
                  className={`group block bg-[#FAF7F0] p-2.5 border border-[#1F1B18]/14 shadow-[0_10px_26px_rgba(31,27,24,0.08)] transition-transform duration-200 ${tilt} ${step} hover:rotate-0`}
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                    <EditorialImage
                      src={item.image}
                      alt={item.imageAlt}
                      containerClassName="w-full h-full"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="pt-3 pb-1 px-1">
                    <p className="font-hand text-lg text-[#A8432A] leading-none">
                      {item.category}
                    </p>
                    <p className="mt-1 font-serif text-base font-semibold text-[#1F1B18] leading-snug">
                      {item.title}
                    </p>
                  </div>
                </a>
              );
            })}
            {galleryLoading && (
              <p role="status" className="sm:col-span-2 lg:col-span-4 p-6 text-center text-sm text-[#1F1B18]/70">
                Loading gallery...
              </p>
            )}
            {!galleryLoading && galleryError && (
              <p role="alert" className="sm:col-span-2 lg:col-span-4 p-6 text-center text-sm text-[#A8432A]">
                {galleryError}
              </p>
            )}
            {!galleryLoading && !galleryError && galleryItems.length === 0 && (
              <p className="sm:col-span-2 lg:col-span-4 p-6 text-center text-sm text-[#1F1B18]/70">
                Gallery works will appear here once they are published.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* 4. Beyond Creative Skills — spacious summary directing to Programmes */}
      <section className="py-22 sm:py-28 lg:py-32 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <SectionHeading
                kicker="Beyond Creative Skills"
                title="Connecting craft practice to livelihood"
                description="Studio training would be paired with product innovation, enterprise literacy, and market access."
              />

              <div
                role="img"
                aria-label="Art practice developing into a livelihood"
                className="inline-flex items-center gap-4 rounded-sm border border-[#1F1B18]/12 bg-[#FAF7F0] px-6 py-4"
              >
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#1F1B18]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E9DFCB] text-[#A8432A]">
                    <Palette className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>Art practice</span>
                </div>
                <ArrowRight className="animate-arrow-drift h-4 w-4 shrink-0 text-[#1A2E4C]" aria-hidden="true" />
                <div className="flex items-center gap-2.5 text-xs font-medium text-[#1F1B18]">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#E9DFCB] text-[#1A2E4C]">
                    <BriefcaseBusiness className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <span>Livelihood</span>
                </div>
              </div>

              <div>
                <a
                  href="/programmes"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onNavigate('/programmes');
                    }
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#A8432A] hover:text-[#86331F] transition-colors"
                >
                  <span>Read Innovation Hub &amp; business modules</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#1F1B18]/12 border-t border-b border-[#1F1B18]/12">
              {BEYOND_SKILLS_PILLARS.map((pillar) => (
                <div key={pillar.id} className="py-7 first:pt-6 last:pb-6 flex items-baseline gap-5">
                  <span className="font-serif text-2xl text-[#A8432A] tabular-nums shrink-0">
                    {pillar.number}
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B18]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#1F1B18]/78 leading-relaxed">
                      {pillar.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CraftPatternStrip variant="weave-flow" />

      {/* 5. Proposed five-year vision & targets */}
      <section className="py-20 sm:py-26 lg:py-28 bg-[#1A2E4C] text-[#F4EFE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              kicker="Our Vision & Impact"
              title="Proposed outcomes for the first five years"
              description="Projected goals LCAC intends to work toward once established in Mtandire Township."
              tone="light"
            />
            <div className="shrink-0">
              <a
                href="/about"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onNavigate('/about');
                  }
                }}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2C14E] hover:text-[#F4EFE4] transition-colors whitespace-nowrap"
              >
                <span>See objectives &amp; governance</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
          <ImpactStats tone="indigo" />
        </div>
      </section>

      {/* 6. Partnerships — clean invitation directing to /partnerships */}
      <section className="py-22 sm:py-28 lg:py-32 bg-[#FAF7F0] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <SectionHeading
                kicker="Strategic Collaboration"
                title="Join the conversation to establish LCAC"
                description="LCAC welcomes dialogue with educators, master artisans, development agencies, sponsors, and market partners. All partnerships remain prospective during this planning stage."
              />
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  href="/partnerships"
                  onNavigate={onNavigate}
                  variant="primary"
                  size="lg"
                >
                  Explore Partnerships
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button
                  href="/contact?type=Partnership%20opportunity"
                  onNavigate={onNavigate}
                  variant="outline"
                  size="lg"
                >
                  Start a conversation
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5 divide-y divide-[#1F1B18]/12 border-t border-b border-[#1F1B18]/12">
              <div className="py-4 flex items-baseline gap-4">
                <span className="font-serif text-sm font-semibold text-[#A8432A] tabular-nums">01</span>
                <span className="font-serif text-lg text-[#1F1B18]">Vocational training &amp; visiting mentors</span>
              </div>
              <div className="py-4 flex items-baseline gap-4">
                <span className="font-serif text-sm font-semibold text-[#A8432A] tabular-nums">02</span>
                <span className="font-serif text-lg text-[#1F1B18]">Studio tools, kilns &amp; establishment grants</span>
              </div>
              <div className="py-4 flex items-baseline gap-4">
                <span className="font-serif text-sm font-semibold text-[#A8432A] tabular-nums">03</span>
                <span className="font-serif text-lg text-[#1F1B18]">Creative incubation &amp; market linkages</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
