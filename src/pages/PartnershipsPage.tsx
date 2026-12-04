import { ArrowRight } from 'lucide-react';
import { PROSPECTIVE_PARTNER_GROUPS } from '../data/partnerships';
import { Button } from '../components/Button';
import { CraftPatternStrip } from '../components/CraftPatternStrip';
import { HeroSection } from '../components/HeroSection';
import { PartnershipSection } from '../components/PartnershipSection';
import { SectionHeading } from '../components/SectionHeading';

interface PartnershipsPageProps {
  onNavigate: (path: string) => void;
}

export function PartnershipsPage({ onNavigate }: PartnershipsPageProps) {
  return (
    <div>
      <HeroSection
        kicker="Partnerships"
        title="Contribute to the establishment of LCAC"
        description="LCAC is seeking conversations with people and organisations interested in creative training, cultural heritage and support for young people in Mtandire Township."
        note="All partnership opportunities are prospective. No organisations are currently identified as confirmed partners."
      />

      <section className="py-14 sm:py-20 bg-[#F4EFE4] border-b border-[#1F1B18]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <PartnershipSection onNavigate={onNavigate} />

          <CraftPatternStrip variant="bead-row" />

          <div className="space-y-8">
            <SectionHeading
              kicker="Prospective Collaborators"
              title="Institutions and practitioners LCAC hopes to engage"
              description="These groups reflect the sectors LCAC intends to invite into dialogue during establishment; none are listed as existing partners."
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {PROSPECTIVE_PARTNER_GROUPS.map((group) => (
                <div
                  key={group.groupTitle}
                  className="p-6 sm:p-7 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 flex flex-col space-y-3"
                >
                  <h3 className="font-serif text-xl font-semibold text-[#1F1B18]">
                    {group.groupTitle}
                  </h3>
                  <p className="text-sm text-[#1F1B18]/80 leading-relaxed">
                    {group.description}
                  </p>
                  <ul className="pt-3 border-t border-[#1F1B18]/10 space-y-1.5 text-xs sm:text-sm text-[#1F1B18]/85">
                    {group.entities.map((entity) => (
                      <li key={entity}>• {entity}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-sm border border-[#1F1B18]/14 bg-[#1A2E4C] text-[#F4EFE4] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E09F3E]">
                Establishment Dialogue
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold">
                Explore a prospective collaboration with LCAC
              </h2>
              <p className="text-sm sm:text-base text-[#F4EFE4]/85 leading-relaxed">
                A partner could contribute knowledge, mentorship, studio tools, training support or resources as the Mtandire centre takes shape.
              </p>
            </div>
            <div className="shrink-0">
              <Button
                href="/contact?type=Partnership%20opportunity"
                onNavigate={onNavigate}
                variant="secondary"
                size="lg"
              >
                Contact LCAC
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
