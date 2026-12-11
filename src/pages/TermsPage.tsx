import { INSTITUTIONAL_IDENTITY } from '../data/site';
import { Button } from '../components/Button';
import { HeroSection } from '../components/HeroSection';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

const TERMS_SECTIONS = [
  {
    number: '01',
    title: 'About These Terms',
    body: [
      'Welcome to the website of the Lilongwe Centre for Arts and Craft (LCAC).',
      'These Terms of Use explain the conditions that apply when accessing and using this website. Before continuing to the website, visitors are asked to confirm that they agree to these terms and acknowledge the Privacy Policy.',
      'If you do not agree with these terms, please leave the website.',
    ],
  },
  {
    number: '02',
    title: 'Institutional Status and Website Purpose',
    body: [
      'The Lilongwe Centre for Arts and Craft (LCAC) is a proposed community-based creative skills development centre planned for Mtandire Township, Lilongwe, Malawi.',
      'This website has been developed to introduce the proposed institution, explain its objectives and programmes, showcase creative disciplines, and provide information to individuals and organisations interested in its establishment.',
      'Information published on the website, including proposed programmes, governance arrangements, facilities, partnerships and five-year targets, is provided for general information and planning purposes.',
      'Nothing on this website should be interpreted as a formal offer of enrolment, employment, funding, partnership or any other binding institutional agreement.',
    ],
  },
  {
    number: '03',
    title: 'Programme Information and Illustrative Materials',
    body: [
      'The creative programmes and activities presented on this website reflect LCAC’s proposed areas of work.',
      'Programme descriptions, learning activities and institutional plans may change as the establishment process develops.',
      'Photographs and other visual materials may be used to illustrate creative disciplines, craft traditions and workshop environments. Unless clearly identified otherwise, these images should not be interpreted as photographs of operational LCAC facilities, enrolled students or completed institutional projects.',
      'Visitors should contact LCAC for clarification about any information they wish to rely on.',
    ],
  },
  {
    number: '04',
    title: 'Acceptable Use',
    body: [
      'Visitors are welcome to browse the website, share its public information and use the available contact channels for legitimate enquiries.',
      'When using the website, you agree not to: submit false, misleading or harmful information; use contact forms to send spam or unsolicited bulk messages; attempt to gain unauthorised access to the website or its systems; interfere with the website’s operation, security or availability; use the website for unlawful purposes; or copy or distribute website content in a way that infringes the rights of others.',
      'LCAC reserves the right to restrict access where website use threatens its security or proper operation.',
    ],
  },
  {
    number: '05',
    title: 'Contact Forms and Enquiries',
    body: [
      'The website may provide contact forms for programme enquiries, general questions, partnership interests, sponsorship and volunteering.',
      'Submitting an enquiry does not constitute an application for admission, confirmation of enrolment, acceptance into a programme or a commitment by LCAC to provide a service.',
      'LCAC will make reasonable efforts to respond to enquiries through the contact details provided. However, submitting a form does not guarantee a response within a particular period.',
      'Visitors are responsible for ensuring that the information they provide is accurate and appropriate.',
      'Personal information submitted through the website is handled in accordance with the LCAC Privacy Policy.',
    ],
  },
  {
    number: '06',
    title: 'Intellectual Property and Use of Content',
    body: [
      'Website content, including written materials, institutional statements, programme descriptions, graphic elements and branding, is intended to represent the LCAC planning initiative.',
      'Unless otherwise stated, this material should not be reproduced, modified or used commercially without appropriate permission.',
      'Non-commercial educational reference and community sharing are welcome where the source is properly acknowledged.',
      'Some photographs, illustrations and other materials may belong to their respective creators or rights holders. Their inclusion on the website does not automatically transfer ownership or grant permission for unrestricted reuse.',
      'If you wish to reproduce material from the website, please contact LCAC for clarification.',
    ],
  },
  {
    number: '07',
    title: 'External Links and Prospective Partnerships',
    body: [
      'The website may contain links to external websites or refer to organisations, institutions and networks that may have an interest in supporting LCAC.',
      'These references are provided for information purposes. They do not necessarily represent formal partnerships, endorsements or signed agreements.',
      'LCAC does not control external websites and cannot guarantee the accuracy, availability or privacy practices of their content.',
      'Visitors should review the relevant terms and privacy policies when using external services.',
    ],
  },
  {
    number: '08',
    title: 'Website Availability and Accuracy',
    body: [
      'LCAC makes reasonable efforts to keep the website information clear and up to date.',
      'However, information may occasionally be incomplete, outdated or subject to change as institutional plans develop.',
      'LCAC does not guarantee uninterrupted access to the website. Maintenance, technical issues or circumstances beyond its control may affect availability.',
      'Visitors should contact LCAC directly where confirmation of particular information is required.',
    ],
  },
  {
    number: '09',
    title: 'Limitation of Responsibility',
    body: [
      'Website information is provided for general informational purposes.',
      'LCAC is not responsible for decisions made solely on the basis of preliminary information published on the website, particularly where programme arrangements, facilities or institutional plans have not yet been finalised.',
      'Nothing in these terms is intended to exclude responsibilities that cannot lawfully be excluded under applicable law.',
    ],
  },
  {
    number: '10',
    title: 'Changes to These Terms',
    body: [
      'These Terms of Use may be revised as LCAC progresses towards formal establishment and develops its programmes and services.',
      'Updates will be published on this page with a revised effective date.',
      'Visitors are encouraged to review the terms periodically.',
    ],
  },
  {
    number: '11',
    title: 'Contact',
    body: [
      'For questions about these Terms of Use or the information published on this website, please contact LCAC through the Contact page.',
      'Lilongwe Centre for Arts and Craft (LCAC) — Mtandire Township, Lilongwe, Malawi.',
    ],
  },
];

export function TermsPage({ onNavigate }: TermsPageProps) {
  return (
    <div>
      <HeroSection
        kicker="Institutional Policy"
        title="Terms of Use"
        description="Terms governing access to and use of the Lilongwe Centre for Arts and Craft (LCAC) website."
        note={INSTITUTIONAL_IDENTITY.statusNotice}
      />

      <section className="py-14 sm:py-18 bg-[#F4EFE4]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#1F1B18]/12 text-xs text-[#1F1B18]/70">
            <span>Applicable to: Lilongwe Centre for Arts and Craft (LCAC)</span>
            <span>Effective date: December 2026</span>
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
