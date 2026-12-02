import { MapPin, Mail, Phone, Globe } from 'lucide-react';
import { CONTACT_PLACEHOLDERS, INSTITUTIONAL_IDENTITY } from '../data/site';
import { PROGRAMMES } from '../data/programmes';
import type { EnquiryCategory } from '../types/lcac';
import { ContactForm } from '../components/ContactForm';
import { HeroSection } from '../components/HeroSection';

export function ContactPage() {
  const searchParams = new URLSearchParams(window.location.search);
  const requestedCategory = searchParams.get('type');
  const categories: EnquiryCategory[] = [
    'Programme enquiry',
    'General enquiry',
    'Partnership opportunity',
    'Sponsorship',
    'Volunteering',
    'Other',
  ];
  const initialCategory = categories.find((category) => category === requestedCategory);
  const requestedProgramme = searchParams.get('programme') ?? '';
  const initialProgrammeSlug = PROGRAMMES.some(
    (programme) => programme.slug === requestedProgramme
  )
    ? requestedProgramme
    : '';

  return (
    <div>
      <HeroSection
        kicker="Connect With LCAC"
        title="Get in Touch."
        description="Ask about the proposed programmes, share an interest in LCAC’s establishment or discuss a possible partnership."
        note={INSTITUTIONAL_IDENTITY.statusNotice}
      />

      <section className="py-14 sm:py-18 bg-[#F4EFE4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm
              key={`${initialCategory ?? ''}:${initialProgrammeSlug}`}
              initialCategory={initialCategory}
              initialProgrammeSlug={initialProgrammeSlug}
            />
          </div>

          {/* Location & Placeholders Sidebar */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-sm bg-[#FAF7F0] border border-[#1F1B18]/14 space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-[#1F1B18]">
                Contact Details
              </h2>

              <dl className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#A8432A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1F1B18]">Proposed Location</dt>
                    <dd className="text-[#1F1B18]/80 mt-0.5">
                      {CONTACT_PLACEHOLDERS.addressLine1}
                      <br />
                      {CONTACT_PLACEHOLDERS.addressLine2}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#A8432A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1F1B18]">Email Address</dt>
                    <dd className="text-[#1F1B18]/75 mt-0.5">
                      {CONTACT_PLACEHOLDERS.emailPlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#A8432A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1F1B18]">Telephone</dt>
                    <dd className="text-[#1F1B18]/75 mt-0.5">
                      {CONTACT_PLACEHOLDERS.phonePlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="w-4 h-4 text-[#A8432A] shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#1F1B18]">Social Media Channels</dt>
                    <dd className="mt-1 space-y-1 text-xs text-[#1F1B18]/75">
                      {CONTACT_PLACEHOLDERS.socialPlaceholders.map((item) => (
                        <div key={item.platform}>
                          <span className="font-medium text-[#1F1B18]">{item.platform}:</span>{' '}
                          {item.handle}
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Clean Stylized Architectural Location Context Card */}
            <div className="p-6 rounded-sm bg-[#1A2E4C] text-[#F4EFE4] space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#E09F3E]">
                  Proposed Site Context
                </p>
                <span className="text-xs text-[#F4EFE4]/75">Lilongwe, Malawi</span>
              </div>

              <div
                aria-label="Schematic location card identifying Mtandire Township in Lilongwe, Malawi"
                className="relative rounded-sm bg-[#14243D] border border-[#F4EFE4]/15 p-5 overflow-hidden"
              >
                <svg
                  viewBox="0 0 360 150"
                  className="w-full h-36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M15 110 C 90 95, 160 120, 240 85 C 290 65, 330 70, 350 60"
                    stroke="#E09F3E"
                    strokeOpacity="0.4"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M35 35 L 145 78 L 310 130"
                    stroke="#F4EFE4"
                    strokeOpacity="0.22"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M145 20 L 145 135"
                    stroke="#F4EFE4"
                    strokeOpacity="0.2"
                    strokeWidth="1.5"
                  />
                  <circle cx="178" cy="78" r="24" fill="#A8432A" fillOpacity="0.32" />
                  <circle cx="178" cy="78" r="7" fill="#F2C14E" />
                  <text
                    x="192"
                    y="75"
                    fill="#F4EFE4"
                    fontSize="11"
                    fontFamily="Georgia, serif"
                  >
                    Mtandire Township
                  </text>
                  <text
                    x="192"
                    y="91"
                    fill="#F4EFE4"
                    fillOpacity="0.72"
                    fontSize="9"
                    fontFamily="sans-serif"
                  >
                    Proposed LCAC Site · Lilongwe
                  </text>
                </svg>
              </div>

              <p className="text-xs text-[#F4EFE4]/80 leading-relaxed">
                Mtandire Township is a residential community in Lilongwe, Malawi. The exact street
                address and campus location are not yet confirmed.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
