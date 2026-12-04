import { INSTITUTIONAL_IDENTITY } from '../data/site';
import { Button } from '../components/Button';
import { HeroSection } from '../components/HeroSection';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

const PRIVACY_SECTIONS = [
  {
    number: '01',
    title: 'Scope & Pre-Establishment Commitment',
    body: [
      'The Lilongwe Centre for Arts and Craft (LCAC) respects the privacy of prospective learners, parents or guardians, craft mentors, community leaders, and institutional partners visiting this website.',
      'This Privacy Policy outlines how information submitted during LCAC’s planning stage is handled, stored, and protected.',
    ],
  },
  {
    number: '02',
    title: 'Information You Choose to Share',
    body: [
      'When you complete an enquiry on the Contact page, you may voluntarily provide your full name, email address, optional telephone number, enquiry category, programme of interest, and message.',
      'In this current front-end prototype, contact submissions are validated in your browser to preview communication workflows and are not transmitted to external marketing brokers or third-party data resellers.',
    ],
  },
  {
    number: '03',
    title: 'How Enquiry Information Would Be Used',
    body: [
      'Once live enquiry channels are connected upon LCAC’s formal establishment, contact details shared with LCAC would be used strictly to respond to your question, share updates on proposed programmes, or coordinate prospective partnerships and community support.',
      'LCAC will never sell, rent, or trade personal contact details to third parties.',
    ],
  },
  {
    number: '04',
    title: 'Youth Safeguarding & Community Trust',
    body: [
      'Because LCAC intends to serve young people aged 15–35, safeguarding and dignity are central to our governance model. Formal registration, learner photography consent, and parent or guardian involvement protocols for participants under 18 will be published and enforced prior to any cohort intake.',
    ],
  },
  {
    number: '05',
    title: 'Essential Browser Storage & Analytics',
    body: [
      'This website uses only standard, essential browser functionality required to render pages and route navigation cleanly. No invasive cross-site advertising trackers or behavioural profiling cookies are deployed.',
    ],
  },
  {
    number: '06',
    title: 'Your Choices & Questions',
    body: [
      'You may browse all public sections of the LCAC website without submitting personal details. If you have questions about how privacy and safeguarding policies are being structured ahead of establishment, please reach out through our Contact page.',
    ],
  },
];

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div>
      <HeroSection
        kicker="Institutional Policy"
        title="Privacy Policy"
        description="How the Lilongwe Centre for Arts and Craft (LCAC) approaches visitor privacy, enquiry details, and youth safeguarding standards."
        note={INSTITUTIONAL_IDENTITY.statusNotice}
      />

      <section className="py-14 sm:py-18 bg-[#F4EFE4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1F1B18]/12 text-xs text-[#1F1B18]/70">
            <span>Applicable to: Lilongwe Centre for Arts and Craft (LCAC)</span>
            <span>Effective during planning stage · 2026</span>
          </div>

          <div className="space-y-5">
            {PRIVACY_SECTIONS.map((section) => (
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
              href="/terms"
              onNavigate={onNavigate}
              variant="outline"
              size="md"
            >
              Read Terms of Use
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
