import { ArrowRight, BriefcaseBusiness, Palette } from 'lucide-react';
import aboutImage from '../assets/images/about_basket_weaving_1795640094024.jpg';
import { GALLERY_ITEMS } from '../data/gallery';
import { PROGRAMMES } from '../data/programmes';
import { BEYOND_SKILLS_PILLARS, INSTITUTIONAL_IDENTITY } from '../data/site';
import { Button } from '../components/Button';
import { CraftPatternStrip } from '../components/CraftPatternStrip';
import { EditorialImage } from '../components/EditorialImage';
import { HeroCraftCollage } from '../components/HeroCraftCollage';
import { ImpactStats } from '../components/ImpactStats';
import { PartnershipSection } from '../components/PartnershipSection';
import { ProgrammeCard } from '../components/ProgrammeCard';
import { SectionHeading } from '../components/SectionHeading';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

const FEATURED_WALL_ITEMS = [
  GALLERY_ITEMS[2], // Pottery & ceramics
  GALLERY_ITEMS[7], // Beadwork
  GALLERY_ITEMS[6], // Leather craft
  GALLERY_ITEMS[11], // Metal art
].filter(Boolean);

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero Craft Collage — the one bold, scroll-reactive centrepiece */}
      <HeroCraftCollage onNavigate={onNavigate} />

      {/* Who we are — calm, grounded raffia canvas with pinned basketry study */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#FAF7F0] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                kicker="Who We Are"
                title="A proposed centre for Mtandire’s young creatives"
              />
              <div className="space-y-4 text-base text-[#1F1B18]/85 leading-[1.75] max-w-2xl">
                <p>
                  The <strong className="font-semibold text-[#1F1B18]">{INSTITUTIONAL_IDENTITY.name} (LCAC)</strong>{' '}
                  is a proposed inclusive hub in {INSTITUTIONAL_IDENTITY.location}. It is designed
                  for young people seeking practical, welcoming routes into creative work.
                </p>
                <p>
                  Training would bring hands-on artistic practice together with business skills,
                  mentorship and market awareness. The aim is to prepare young people for work in
                  the creative sector or for starting their own small enterprise.
                </p>
              </div>
              <div className="pt-1">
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
                  <span>Read our full institutional concept</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="relative bg-[#FAF7F0] p-3 border border-[#1F1B18]/14 shadow-[0_12px_30px_rgba(31,27,24,0.08)] md:-rotate-[1.1deg]">
                <span
                  aria-hidden="true"
                  className="hidden sm:block absolute -top-2.5 left-10 w-14 h-4 bg-[#E9DFCB]/90 border border-[#1F1B18]/15 -rotate-2 z-10"
                />
                <div className="aspect-[16/10] overflow-hidden bg-[#E9DFCB]">
                  <EditorialImage
                    src={aboutImage}
                    alt="Illustrative close-up of hands weaving a natural-fibre basket"
                    containerClassName="w-full h-full"
                  />
                </div>
                <figcaption className="mt-2.5 px-1 flex items-baseline justify-between gap-3">
                  <span className="font-hand text-lg text-[#1A2E4C]">
                    reed &amp; sisal weaving
                  </span>
                  <span className="text-[11px] text-[#1F1B18]/55">
                    Illustrative craft image
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#F4EFE4] py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <CraftPatternStrip variant="bead-row" />
        </div>
      </div>

      {/* Our programmes */}
      <section className="py-14 sm:py-20 lg:py-22 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <SectionHeading
              kicker="Proposed Training Framework"
              title="Fourteen proposed creative disciplines"
              description="The programmes bring together Malawian craft traditions, contemporary design, digital media and performance."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {PROGRAMMES.slice(0, 3).map((programme) => (
              <ProgrammeCard
                key={programme.id}
                programme={programme}
                onNavigate={onNavigate}
              />
            ))}
          </div>

          <div className="flex justify-center">
            <Button
              href="/programmes"
              onNavigate={onNavigate}
              variant="outline"
              size="md"
            >
              View all 14 programmes
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Studio wall preview — putting craft on the wall, framed by steady woven patterns */}
      <section className="relative bg-[#FAF7F0] border-b border-[#1F1B18]/12 overflow-hidden">
        <CraftPatternStrip variant="chitenje-flow" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <SectionHeading
              kicker="Craft & Materials"
              title="Work across clay, beads, leather and metal"
              description="Illustrative studio visuals showing the materials and techniques LCAC proposes to teach."
            />
            <div className="shrink-0">
              <Button
                href="/gallery"
                onNavigate={onNavigate}
                variant="outline"
                size="md"
              >
                Open full gallery
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_WALL_ITEMS.map((item, idx) => {
              const tilt =
                idx % 2 === 0 ? 'md:-rotate-[0.8deg]' : 'md:rotate-[0.9deg]';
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
                  className={`group block bg-[#FAF7F0] p-2.5 border border-[#1F1B18]/14 shadow-[0_8px_22px_rgba(31,27,24,0.07)] transition-transform duration-200 ${tilt} hover:rotate-0`}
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
          </div>
        </div>

      </section>

      {/* Skills to opportunity */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <SectionHeading
                kicker="Beyond Creative Skills"
                title="Creative practice and practical support"
                description="The proposed LCAC model would pair studio practice with business development, life skills and links to potential markets."
              />
              <div className="rounded-sm bg-[#E9DFCB] border border-[#1F1B18]/12 p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#A8432A]">
                  The bigger picture
                </p>
                <p className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#1F1B18]">
                  Learn a craft. Develop a business. Find a place in the creative community.
                </p>
              </div>
              <div
                role="img"
                aria-label="Art practice developing into a livelihood"
                className="flex items-center justify-center gap-3 rounded-sm border border-[#1F1B18]/12 bg-[#FAF7F0] p-5 sm:gap-5 sm:p-6"
              >
                <div className="flex flex-col items-center gap-2 text-center text-xs font-medium text-[#1F1B18]">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E9DFCB] text-[#A8432A]">
                    <Palette className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span>Art practice</span>
                </div>
                <ArrowRight className="animate-arrow-drift h-5 w-5 shrink-0 text-[#1A2E4C]" aria-hidden="true" />
                <div className="flex flex-col items-center gap-2 text-center text-xs font-medium text-[#1F1B18]">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E9DFCB] text-[#1A2E4C]">
                    <BriefcaseBusiness className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span>Livelihood</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#1F1B18]/12 border-t border-b border-[#1F1B18]/12">
              {BEYOND_SKILLS_PILLARS.map((pillar) => (
                <div key={pillar.id} className="py-8 first:pt-6 last:pb-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl text-[#A8432A] tabular-nums shrink-0">
                      {pillar.number}
                    </span>
                    <div className="space-y-3">
                      <h3 className="font-serif text-2xl font-semibold text-[#1F1B18]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#1F1B18]/80 leading-relaxed">
                        {pillar.summary}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-2 text-xs sm:text-sm text-[#1A2E4C] font-medium">
                        {pillar.points.map((point) => (
                          <li key={point}>• {point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CraftPatternStrip variant="weave-flow" />

      {/* Proposed five-year targets */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#1A2E4C] text-[#F4EFE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            kicker="Our Vision & Impact"
            title="Proposed outcomes for the first five years"
            description="These targets describe what LCAC hopes to measure after establishment, including skills training, employment or self-employment and youth-led enterprises."
            tone="light"
          />
          <ImpactStats tone="indigo" />
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#FAF7F0] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PartnershipSection onNavigate={onNavigate} compact />
        </div>
      </section>
    </div>
  );
}
