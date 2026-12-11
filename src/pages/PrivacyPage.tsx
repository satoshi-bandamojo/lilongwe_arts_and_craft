import { INSTITUTIONAL_IDENTITY } from '../data/site';
import { Button } from '../components/Button';
import { HeroSection } from '../components/HeroSection';

interface PrivacyPageProps {
  onNavigate: (path: string) => void;
}

const PRIVACY_SECTIONS = [
  {
    number: '01',
    title: 'Introduction',
    body: [
      'The Lilongwe Centre for Arts and Craft (LCAC) respects the privacy of everyone who visits its website or communicates with the organisation.',
      'This policy explains what personal information may be collected, how it is used and the steps taken to protect it. It applies to prospective learners, parents and guardians, artists, community members, mentors and institutional partners who interact with LCAC through its website.',
      'As LCAC continues its establishment process, this policy will be reviewed and updated as its activities and services develop.',
    ],
  },
  {
    number: '02',
    title: 'Information We Collect',
    body: [
      'Visitors can browse the public information without submitting contact details. Policy acceptance is recorded as described below.',
      'When using the contact form, visitors may be asked to provide: full name, email address, optional telephone number, type of enquiry, optional programme of interest, and message.',
      'When a visitor accepts the website policies, LCAC records a randomly generated browser-session identifier, the versions of the Terms of Use and Privacy Policy, and the time of acceptance. This record does not include an IP address or account identity.',
      'If a newsletter subscription service is available, we may also collect an email address from individuals who choose to subscribe.',
      'We only request information that is relevant to the enquiry or service being provided.',
    ],
  },
  {
    number: '03',
    title: 'How We Use Your Information',
    body: [
      'Information submitted through the website may be used to respond to questions and programme enquiries, provide information about LCAC’s proposed programmes and activities, respond to partnership, sponsorship and volunteering requests, share institutional updates with people who have subscribed to receive them, and improve communication with the community and interested stakeholders.',
      'We will not use personal information for purposes unrelated to the reason it was provided without an appropriate basis to do so.',
    ],
  },
  {
    number: '04',
    title: 'Sharing of Information',
    body: [
      'LCAC does not sell, rent or trade personal information.',
      'Information may be handled by trusted service providers that help operate the website, such as website hosting, database and email services. These providers should only process information as necessary to deliver their services.',
      'We may also disclose information where required by law or where necessary to protect the rights and safety of individuals.',
    ],
  },
  {
    number: '05',
    title: 'Data Storage and Security',
    body: [
      'LCAC takes reasonable steps to protect personal information against unauthorised access, loss, misuse or disclosure.',
      'Information submitted through the website may be stored using secure digital services. Access should be limited to individuals who need the information to carry out their responsibilities.',
      'While we take reasonable precautions, no online system can be guaranteed to be completely secure.',
    ],
  },
  {
    number: '06',
    title: 'Youth Safeguarding and Privacy',
    body: [
      'LCAC intends to work with young people, including individuals under the age of 18. Their safety, privacy and dignity must be respected in all institutional activities.',
      'Before formal learner intake begins, LCAC will establish appropriate procedures for handling information about minors, obtaining parent or guardian consent where required, and managing photographs or other identifiable material.',
      'Photographs and personal stories involving learners will not be treated as general promotional material without appropriate consent.',
    ],
  },
  {
    number: '07',
    title: 'Cookies and Website Usage',
    body: [
      'The website uses browser session storage to remember policy acceptance during the current browser session. This is not a cookie and is not used for cross-site tracking.',
      'LCAC does not intend to use invasive advertising trackers or behavioural profiling to monitor visitors across other websites.',
      'If additional analytics or third-party tracking services are introduced, this policy will be updated to explain their use.',
    ],
  },
  {
    number: '08',
    title: 'How Long We Keep Information',
    body: [
      'Personal information will only be kept for as long as it is needed for the purpose for which it was collected, or as required by applicable legal or administrative obligations.',
      'Policy consent records are retained as needed to document acceptance and meet applicable legal or administrative obligations.',
      'Enquiries that are no longer needed should be securely deleted or otherwise disposed of.',
      'Newsletter subscribers may request to stop receiving communications at any time.',
    ],
  },
  {
    number: '09',
    title: 'Your Choices and Privacy Rights',
    body: [
      'You may choose not to provide personal information when browsing the public sections of the website.',
      'If you have submitted information to LCAC, you may contact the organisation to ask what personal information is held about you, request correction of inaccurate information, request deletion of information where appropriate, withdraw consent where processing is based on consent, or ask questions about how your information is used.',
      'Some information may need to be retained where there is a legitimate legal or administrative reason.',
    ],
  },
  {
    number: '10',
    title: 'External Links',
    body: [
      'The website may contain links to other organisations, institutions or external websites.',
      'LCAC is not responsible for the privacy practices or content of those websites. Visitors are encouraged to read the privacy policies of external services they choose to use.',
    ],
  },
  {
    number: '11',
    title: 'Changes to This Policy',
    body: [
      'This policy may be updated as LCAC develops its programmes, services and website.',
      'Any changes will be published on this page, together with the revised effective date.',
    ],
  },
  {
    number: '12',
    title: 'Contact Us',
    body: [
      'If you have questions about this Privacy Policy or how your personal information is handled, please contact LCAC through the Contact page on this website.',
      'Lilongwe Centre for Arts and Craft (LCAC) — Mtandire Township, Lilongwe, Malawi.',
    ],
  },
];

export function PrivacyPage({ onNavigate }: PrivacyPageProps) {
  return (
    <div>
      <HeroSection
        kicker="Institutional Policy"
        title="Privacy Policy"
        description="How the Lilongwe Centre for Arts and Craft (LCAC) collects, uses and protects personal information."
        note={INSTITUTIONAL_IDENTITY.statusNotice}
      />

      <section className="py-14 sm:py-18 bg-[#F4EFE4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1F1B18]/12 text-xs text-[#1F1B18]/70">
            <span>Applicable to: Lilongwe Centre for Arts and Craft (LCAC)</span>
            <span>Effective date: December 2026</span>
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
