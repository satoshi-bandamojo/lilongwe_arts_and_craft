import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { HeroSection } from '../components/HeroSection';

interface PartnershipsPageProps {
  onNavigate: (path: string) => void;
}

const PARTNERSHIP_AREAS = [
  'Education and vocational training',
  'Artists and creative practitioners',
  'Development organisations',
  'Government and public institutions',
  'Sponsors and community supporters',
];

export function PartnershipsPage({ onNavigate }: PartnershipsPageProps) {
  return (
    <div>
      <HeroSection
        kicker="Partnerships"
        title="Build creative opportunities together."
        description="LCAC welcomes conversations with people and organisations who share an interest in creative skills, cultural heritage, and opportunities for young people in Mtandire."
        note="All partnership opportunities are prospective. No organisations are currently identified as confirmed partners."
      />

      <section className="py-14 sm:py-18 bg-[#F2EBDD]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-lg border border-[#272522]/12 bg-[#F7F2E8] p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#272522]">
              Ways to collaborate
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#272522]/80">
              Partners could contribute knowledge, mentorship, equipment, training support, or resources as LCAC works toward establishment.
            </p>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2 text-sm text-[#272522]/85">
              {PARTNERSHIP_AREAS.map((area) => (
                <li key={area} className="flex items-start gap-2">
                  <span className="text-[#963F2D]" aria-hidden="true">•</span>
                  <span>{area}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7">
              <Button
                href="/contact?type=Partnership%20opportunity"
                onNavigate={onNavigate}
                variant="primary"
                size="md"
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
