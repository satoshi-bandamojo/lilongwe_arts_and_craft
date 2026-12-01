import {
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  type LucideIcon,
} from 'lucide-react';
import { CONTACT_PLACEHOLDERS, INSTITUTIONAL_IDENTITY, NAV_ITEMS } from '../data/site';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate: (path: string) => void;
}

const SOCIAL_ICONS: Record<string, LucideIcon> = {
  Instagram,
  Facebook,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      onNavigate(path);
    }
  };

  return (
    <footer className="bg-[#272522] text-[#F2EBDD] border-t border-[#D6A15C]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-3">
            <a href="/" onClick={(event) => handleLink(event, '/')} aria-label="LCAC home">
              <BrandMark variant="light" />
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-[#F2EBDD]/75">
              A proposed community creative skills centre in {INSTITUTIONAL_IDENTITY.location}.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="font-serif text-base font-semibold">Explore</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(event) => handleLink(event, item.path)}
                    className="text-sm text-[#F2EBDD]/75 transition-colors hover:text-[#D6A15C]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-serif text-base font-semibold">Social channels</h2>
            <ul aria-label="Social channels" className="mt-3 flex items-center gap-3">
              {CONTACT_PLACEHOLDERS.socialPlaceholders.map(({ platform }) => {
                const Icon = SOCIAL_ICONS[platform];
                return (
                  <li key={platform}>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F2EBDD]/20 text-[#D6A15C]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span className="sr-only">{platform} channel</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#F2EBDD]/15 pt-5 text-xs text-[#F2EBDD]/60">
          © {new Date().getFullYear()} Lilongwe Centre for Arts and Craft · Mtandire, Lilongwe, Malawi
        </div>
      </div>
    </footer>
  );
}
