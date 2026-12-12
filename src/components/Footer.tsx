import {
  Facebook,
  Linkedin,
  type LucideIcon,
} from 'lucide-react';
import { CONTACT_PLACEHOLDERS, INSTITUTIONAL_IDENTITY, NAV_ITEMS } from '../data/site';
import { CraftPatternStrip } from './CraftPatternStrip';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Facebook,
  LinkedIn: Linkedin,
};

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="bg-[#1A2E4C] text-[#F4EFE4]">
      <CraftPatternStrip variant="section-divider" motion />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3.5">
            <a
              href="/"
              onClick={(event) => handleLink(event, '/')}
              aria-label="LCAC home"
              className="font-serif text-xl font-semibold text-[#F4EFE4]"
            >
              LCAC
            </a>
            <p className="font-serif text-lg text-[#F4EFE4]">
              {INSTITUTIONAL_IDENTITY.name}
            </p>
            <p className="max-w-sm text-sm leading-relaxed text-[#F4EFE4]/80">
              A proposed community creative skills centre in {INSTITUTIONAL_IDENTITY.location}.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="lg:col-span-4">
            <h2 className="font-serif text-base font-semibold text-[#E09F3E]">Explore</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(event) => handleLink(event, item.path)}
                    className="text-sm text-[#F4EFE4]/80 transition-colors hover:text-[#E09F3E]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="font-serif text-base font-semibold text-[#E09F3E]">
              Social channels
            </h2>
            <p className="mt-2 text-xs text-[#F4EFE4]/70 leading-relaxed">
              Channels to be announced upon establishment.
            </p>
            <ul aria-label="Social channels" className="mt-3 flex items-center gap-3">
              {CONTACT_PLACEHOLDERS.socialPlaceholders.map(({ platform }) => {
                const Icon = SOCIAL_ICONS[platform];
                return (
                  <li key={platform}>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[#F4EFE4]/20 text-[#E09F3E]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">{platform} channel</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#F4EFE4]/15 pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#F4EFE4]/70">
          <span>
            © {new Date().getFullYear()} Lilongwe Centre for Arts and Craft (LCAC) · Mtandire, Lilongwe, Malawi
          </span>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href="/terms"
              onClick={(event) => handleLink(event, '/terms')}
              className="transition-colors hover:text-[#E09F3E] focus-visible:outline-none focus-visible:text-[#E09F3E]"
            >
              Terms of Use
            </a>
            <a
              href="/privacy"
              onClick={(event) => handleLink(event, '/privacy')}
              className="transition-colors hover:text-[#E09F3E] focus-visible:outline-none focus-visible:text-[#E09F3E]"
            >
              Privacy Policy
            </a>
            <a
              href="/admin/login"
              onClick={(event) => handleLink(event, '/admin/login')}
              className="transition-colors hover:text-[#E09F3E] focus-visible:outline-none focus-visible:text-[#E09F3E]"
            >
              Administration
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
