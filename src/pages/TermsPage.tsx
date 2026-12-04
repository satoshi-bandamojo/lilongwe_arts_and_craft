import { INSTITUTIONAL_IDENTITY } from '../data/site';
import { Button } from '../components/Button';
import { HeroSection } from '../components/HeroSection';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

const TERMS_SECTIONS = [
  {
    number: '01',
    title: 'Institutional Planning Status & Informational Purpose',
    body: [
      'The Lilongwe Centre for Arts and Craft (LCAC) is a proposed community-based creative skills development centre planned for Mtandire Township, Lilongwe, Malawi.',
      'All content published on this website—including proposed training disciplines, governance structures, five-year planning projections, and strategic partnership areas—is provided solely for public information, community consultation, and establishment planning. Nothing on this site constitutes a formal offer of enrolment, employment, grant award, or binding institutional contract.',
    ],
  },
  {
    number: '02',
    title: 'Illustrative Imagery & Pre-Establishment Materials',
    body: [
      'Because LCAC has not yet opened physical studios or enrolled cohorts, studio and craft photographs displayed across this site are illustrative representations of Malawian artistic disciplines and workshop settings rather than photographs of completed LCAC facilities or active students.',
      'Visual assets, programme descriptions, and curriculum outlines remain subject to revision as community consultations, tutor appointments, and facility planning advance.',
    ],
  },
  {
    number: '03',
    title: 'Acceptable Use of Website & Enquiry Channels',
    body: [
      'Visitors may browse this website and submit general, programme-interest, sponsorship, volunteering, or partnership enquiries strictly for legitimate communication connected to LCAC’s proposed establishment.',
      'You agree not to submit false, misleading, harmful, or automated bulk messages through the website forms, nor attempt to disrupt site availability, integrity, or security.',
    ],
  },
  {
    number: '04',
    title: 'Intellectual Property & Attribution',
    body: [
      'Unless otherwise noted, the LCAC name, institutional statements, programme frameworks, and site copy belong to the Lilongwe Centre for Arts and Craft planning initiative. Non-commercial community sharing and educational reference are welcomed with clear attribution to LCAC.',
    ],
  },
  {
    number: '05',
    title: 'External Links & Prospective Partnerships',
    body: [
      'Any future references to external organisations, supporting agencies, or craft networks are provided for informational context only. Prospective partnership categories do not imply existing endorsements or signed agreements.',
    ],
  },
  {
    number: '06',
    title: 'Updates to These Terms',
    body: [
      'These Terms of Use will be reviewed and updated once LCAC completes formal registration, governance onboarding, and student admission policies. Continued use of the website constitutes acceptance of the published terms.',
    ],
  },
];

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div>
      <HeroSection
        kicker="Institutional Policy"
        title="Terms of Use"
        description="Guidelines governing access to and use of the Lilongwe Centre for Arts and Craft (LCAC) website during the centre’s planning and establishment phase."
        note={INSTITUTIONAL_IDENTITY.statusNotice}
      />

      <section className="py-14 sm:py-18 bg-[#F4EFE4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1F1B18]/12 text-xs text-[#1F1B18]/70">
            <span>Applicable to: Lilongwe Centre for Arts and Craft (LCAC)</span>
            <span>Effective during planning stage · 2026</span>
          </div>

          <div className="space-y-5">
            {TERMS_SECTIONS.map((section) => (
              <article
                key={section.number}
                className="p-6 sm:p-7 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/12 space-y-3"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-base font-semibold text-[#A8432A] tabular-nums">
                    {section.number}
                  </span>
                  <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#1F1B18]">
                    {section.title}
                  </h2>
                </div>
                <div className="space-y-2.5 text-sm sm:text-base text-[#1F1B18]/80 leading-[1.75]">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <Button
              href="/privacy"
              onNavigate={onNavigate}
              variant="outline"
              size="md"
            >
              Read Privacy Policy
            </Button>
            <Button
              href="/contact?type=General%20enquiry"
              onNavigate={onNavigate}
              variant="primary"
              size="md"
            >
              Contact LCAC Planning Team
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
