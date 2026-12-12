import { INSTITUTIONAL_IDENTITY } from '../data/site';
import { Button } from '../components/Button';
import { EditorialImage } from '../components/EditorialImage';
import { HeroSection } from '../components/HeroSection';
import { SectionHeading } from '../components/SectionHeading';
import aboutBasketWeaving from '../assets/images/about_basket_weaving_1795640094024.jpg';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <HeroSection
        kicker="Institutional Profile · Proposed Centre"
        title="A proposed centre for creative learning in Mtandire"
        description="The Lilongwe Centre for Arts and Craft (LCAC) is a proposed community-based centre in Mtandire Township, Lilongwe, Malawi. It would serve vulnerable young people aged 15–35 through practical arts training, entrepreneurship, mentorship and cultural preservation."
        note={INSTITUTIONAL_IDENTITY.statusNotice}
      />

      {/* 1. Background & Story */}
      <section className="py-16 sm:py-20 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              kicker="01 · Background"
              title="Why LCAC is being proposed"
            />
            <div className="space-y-4 text-base text-[#1F1B18]/85 leading-[1.75]">
              <p>
                Many young people in Mtandire and surrounding communities have creative ability,
                but may have limited access to practical training, work experience or business support.
              </p>
              <p>
                LCAC is planned as a local centre where young people can study traditional Malawian
                crafts alongside contemporary design and digital media. Its programmes would also
                include the entrepreneurship and mentorship needed to develop work or a small business.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <figure className="relative bg-[#FAF7F0] p-3 border border-[#1F1B18]/14 shadow-[0_12px_30px_rgba(31,27,24,0.08)] md:rotate-[1deg]">
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -top-2.5 right-8 w-14 h-4 bg-[#E9DFCB]/90 border border-[#1F1B18]/15 rotate-2 z-10"
              />
              <div className="aspect-[4/3] overflow-hidden bg-[#E9DFCB]">
                <EditorialImage
                  src={aboutBasketWeaving}
                  alt="Hands weaving a natural reed basket in a craft workshop"
                  containerClassName="w-full h-full"
                />
              </div>
              <figcaption className="mt-2.5 px-1 flex items-baseline justify-between gap-3">
                <span className="font-hand text-lg text-[#86331F]">
                  basket weaving
                </span>
                <span className="text-[11px] text-[#1F1B18]/55">
                  Illustrative craft visual
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. Challenges Addressed */}
      <section className="py-16 sm:py-20 bg-[#FAF7F0] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            kicker="02 · Community Context"
            title="Challenges LCAC Intends to Address"
            description="LCAC’s proposed model responds directly to interrelated social and economic vulnerabilities affecting youth in Mtandire Township and wider Lilongwe."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INSTITUTIONAL_IDENTITY.challengesAddressed.map((challenge, idx) => (
              <div
                key={challenge}
                className="p-5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/12 flex items-baseline gap-3.5"
              >
                <span className="font-serif text-lg font-semibold text-[#A8432A] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="text-base font-medium text-[#1F1B18]">
                  {challenge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3, 4 & 6. Vision, Mission & Overall Goal */}
      <section className="py-16 sm:py-20 bg-[#1A2E4C] text-[#F4EFE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="p-7 rounded-sm bg-[#14243D] border border-[#F4EFE4]/15 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E09F3E]">
              03 · Vision
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#F4EFE4]">
              Our Long-Term Aspiration
            </h2>
            <p className="text-sm sm:text-base text-[#F4EFE4]/85 leading-relaxed">
              {INSTITUTIONAL_IDENTITY.vision}
            </p>
          </div>

          <div className="p-7 rounded-sm bg-[#14243D] border border-[#F4EFE4]/15 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E09F3E]">
              04 · Mission
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#F4EFE4]">
              How We Intend to Serve
            </h2>
            <p className="text-sm sm:text-base text-[#F4EFE4]/85 leading-relaxed">
              {INSTITUTIONAL_IDENTITY.mission}
            </p>
          </div>

          <div className="p-7 rounded-sm bg-[#14243D] border border-[#F4EFE4]/15 space-y-3">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E09F3E]">
              06 · Overall Goal
            </p>
            <h2 className="font-serif text-2xl font-semibold text-[#F4EFE4]">
              Institutional Purpose
            </h2>
            <p className="text-sm sm:text-base text-[#F4EFE4]/85 leading-relaxed">
              {INSTITUTIONAL_IDENTITY.overallGoal}
            </p>
          </div>
        </div>
      </section>

      {/* 5. Core Values */}
      <section className="py-16 sm:py-20 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeading
            kicker="05 · Guiding Principles"
            title="Nine Core Institutional Values"
            description="The proposed programmes, mentorship and community work would be guided by these nine values."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSTITUTIONAL_IDENTITY.coreValues.map((value, idx) => (
              <div
                key={value.title}
                className="p-6 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/12"
              >
                <p className="text-xs font-semibold text-[#A8432A] tabular-nums mb-1.5">
                  {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1F1B18]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm text-[#1F1B18]/80 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Specific Objectives & 8. Target Beneficiaries */}
      <section className="py-16 sm:py-20 bg-[#FAF7F0] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              kicker="07 · Specific Objectives"
              title="Proposed Institutional Objectives"
            />
            <ol className="space-y-4">
              {INSTITUTIONAL_IDENTITY.specificObjectives.map((obj, idx) => (
                <li
                  key={obj}
                  className="p-5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/12 flex items-start gap-4"
                >
                  <span className="font-serif text-lg font-semibold text-[#A8432A] tabular-nums shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-sm sm:text-base text-[#1F1B18]/85 leading-relaxed">
                    {obj}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              kicker="08 · Target Beneficiaries"
              title="Young People LCAC Intends to Serve"
            />
            <div className="space-y-4">
              {INSTITUTIONAL_IDENTITY.targetBeneficiaries.map((item) => (
                <div
                  key={item.group}
                  className="p-5 rounded-sm bg-[#F4EFE4] border border-[#1F1B18]/12"
                >
                  <h3 className="font-serif text-lg font-semibold text-[#1F1B18]">
                    {item.group}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#1F1B18]/80 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Proposed Organisational Governance Structure */}
      <section className="py-16 sm:py-20 bg-[#F4EFE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <SectionHeading
              kicker="09 · Proposed Governance Structure"
              title="Accountable Leadership Framework"
              description="As a proposed institution, LCAC has defined a clear governance architecture prior to recruitment. No individual trustees or staff members have been appointed at this stage."
            />
            <Button
              href="/partnerships"
              onNavigate={onNavigate}
              variant="outline"
              size="md"
            >
              Partner With Establishment
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INSTITUTIONAL_IDENTITY.proposedGovernance.map((role, idx) => (
              <div
                key={role.role}
                className="p-6 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/12 flex flex-col"
              >
                <p className="text-xs font-semibold text-[#1A2E4C] mb-2">
                  Proposed Role {String(idx + 1).padStart(2, '0')}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1F1B18]">
                  {role.role}
                </h3>
                <p className="mt-2.5 text-sm text-[#1F1B18]/80 leading-relaxed">
                  {role.responsibility}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
