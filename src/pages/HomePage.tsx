import { ArrowRight, BriefcaseBusiness, Palette } from 'lucide-react';
import { PROGRAMMES } from '../data/programmes';
import { BEYOND_SKILLS_PILLARS, INSTITUTIONAL_IDENTITY } from '../data/site';
import { Button } from '../components/Button';
import { EmailSubscribeForm } from '../components/EmailSubscribeForm';
import { HeroSlideshow } from '../components/HeroSlideshow';
import { ImpactStats } from '../components/ImpactStats';
import { PartnershipSection } from '../components/PartnershipSection';
import { ProgrammeCard } from '../components/ProgrammeCard';
import { SectionHeading } from '../components/SectionHeading';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="overflow-hidden border-b border-[#272522]/12 bg-[#F2EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="order-last lg:order-first lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#963F2D] mb-5">
                Lilongwe Centre for Arts and Craft · Mtandire, Lilongwe
              </p>
              <h1 className="hidden font-serif text-5xl font-semibold leading-[0.98] tracking-tight text-[#272522] lg:block lg:text-[4.5rem]">
                Where Creativity
                <span className="block mt-2 text-[#963F2D]">Becomes Opportunity.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#272522]/85 leading-[1.75]">
                <strong className="font-semibold text-[#272522]">LCAC is a proposed community arts and skills centre</strong>{' '}
                for young people aged 15–35. We will teach practical creative skills, connect learning
                to enterprise and markets, and help turn local talent into lasting livelihoods.
              </p>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#272522]/75 leading-relaxed">
                By creating accessible paths to training and income, LCAC aims to respond to youth
                unemployment while celebrating Malawian creativity and strengthening the community.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl">
                <Button href="/programmes" onNavigate={onNavigate} variant="primary" size="lg" className="w-full">
                  Explore Programmes
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Button>
                <Button href="/contact?type=Programme%20enquiry" onNavigate={onNavigate} variant="outline" size="lg" className="w-full">
                  Ask About Programmes
                </Button>
              </div>
              <p className="mt-5 text-xs text-[#272522]/65">
                LCAC is currently in its establishment and planning phase.
              </p>
            </div>

            <div className="order-first lg:order-last lg:col-span-5">
              <HeroSlideshow
                mobileTitle={
                  <h1 className="font-serif text-3xl font-semibold leading-[0.98] tracking-tight text-[#F2EBDD] drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-4xl">
                    Where Creativity
                    <span className="mt-1 block">Becomes Opportunity.</span>
                  </h1>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#F7F2E8] border-b border-[#272522]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl space-y-6">
            <div className="space-y-6">
              <SectionHeading
                kicker="Who We Are"
                title="A creative skills centre, built for community."
              />
              <div className="space-y-4 text-base text-[#272522]/85 leading-[1.75] max-w-2xl">
                <p>
                  The <strong className="font-semibold text-[#272522]">{INSTITUTIONAL_IDENTITY.name} (LCAC)</strong>{' '}
                  is a proposed inclusive hub in {INSTITUTIONAL_IDENTITY.location}. It is designed
                  for young people seeking practical, welcoming routes into creative work.
                </p>
                <p>
                  Training will bring artistic practice together with entrepreneurship, mentorship,
                  and access to markets—so creative talent can grow into skills, self-employment,
                  and stronger local opportunity.
                </p>
              </div>
              <div className="aspect-[16/7] overflow-hidden rounded-lg border border-[#272522]/12 bg-[#E7DEC9]">
                <img
                  src="/hero/about_basket_weaving_1795640094024.jpg"
                  alt="Illustrative close-up of hands weaving a natural-fibre basket"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="text-xs text-[#272522]/60">
                Illustrative image · Not a photograph of LCAC learners or facilities.
              </p>
              <div className="pt-2">
                <a
                  href="/about"
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      onNavigate('/about');
                    }
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#963F2D] hover:text-[#7A3223] transition-colors"
                >
                  <span>Read our full institutional concept</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our programmes */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#F2EBDD] border-b border-[#272522]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <SectionHeading
              kicker="Proposed Training Framework"
              title="Explore our programmes."
              description="Discover creative disciplines that connect Malawian craft heritage with contemporary design, digital media, and performance."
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
              View all programmes
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>

      {/* Skills to opportunity */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#F7F2E8] border-b border-[#272522]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
              <SectionHeading
                kicker="Beyond Creative Skills"
                title="Turning Creative Skills Into Opportunities."
                description="Technical artistry alone is not enough. Every LCAC pathway pairs hands-on studio practice with business development, life skills, and real market channels."
              />
              <div className="rounded-2xl bg-[#E7DEC9] p-6 sm:p-7">
                <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#963F2D]">
                  The bigger picture
                </p>
                <p className="mt-3 font-serif text-2xl font-semibold leading-snug text-[#272522]">
                  Make meaningful work. Build a livelihood. Shape what comes next.
                </p>
              </div>
              <div
                role="img"
                aria-label="Art practice developing into a livelihood"
                className="flex items-center justify-center gap-3 rounded-lg border border-[#272522]/12 bg-[#E7DEC9] p-5 sm:gap-5 sm:p-6"
              >
                <div className="flex flex-col items-center gap-2 text-center text-xs font-medium text-[#272522]">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F2E8] text-[#963F2D]">
                    <Palette className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span>Art practice</span>
                </div>
                <ArrowRight className="animate-arrow-drift h-5 w-5 shrink-0 text-[#963F2D]" aria-hidden="true" />
                <div className="flex flex-col items-center gap-2 text-center text-xs font-medium text-[#272522]">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F7F2E8] text-[#30483C]">
                    <BriefcaseBusiness className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <span>Livelihood</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#272522]/12 border-t border-b border-[#272522]/12">
              {BEYOND_SKILLS_PILLARS.map((pillar) => (
                <div key={pillar.id} className="py-8 first:pt-6 last:pb-6">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-2xl text-[#963F2D] tabular-nums shrink-0">
                      {pillar.number}
                    </span>
                    <div className="space-y-3">
                      <h3 className="font-serif text-2xl font-semibold text-[#272522]">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#272522]/80 leading-relaxed">
                        {pillar.summary}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-2 text-xs sm:text-sm text-[#30483C] font-medium">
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

      {/* Proposed five-year targets */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#30483C] text-[#F2EBDD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <SectionHeading
              kicker="Our Vision & Impact"
              title="Building More Than Skills. Building Futures."
              description="Once established in Mtandire Township, LCAC’s proposed five-year plan is designed to measure real livelihood transitions—from creative skills development to employment, enterprise creation, and community renewal."
              tone="light"
            />
          <ImpactStats tone="forest" />
        </div>
      </section>

      {/* 8. Partnerships */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#F7F2E8] border-b border-[#272522]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <PartnershipSection onNavigate={onNavigate} compact />
        </div>
      </section>

      {/* 9. Final Call to Action */}
      <section className="py-16 sm:py-22 lg:py-24 bg-[#F2EBDD]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#963F2D]">
            Join the Establishment Journey
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#272522] leading-[1.12]">
            Get updates as LCAC takes shape.
          </h2>
          <p className="text-base sm:text-lg text-[#272522]/80 leading-[1.7] max-w-2xl mx-auto">
            Subscribe for news about the centre’s establishment, programmes, and opportunities to get involved.
          </p>
          <EmailSubscribeForm />
        </div>
      </section>

    </div>
  );
}
