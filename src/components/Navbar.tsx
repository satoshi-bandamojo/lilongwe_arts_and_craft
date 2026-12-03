import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/site';
import type { PageKey } from '../types/lcac';
import { isNavActive } from '../utils/router';
import { BrandMark } from './BrandMark';
import { Button } from './Button';
import { CraftPatternStrip } from './CraftPatternStrip';

interface NavbarProps {
  currentPage: PageKey;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F4EFE4]/95 backdrop-blur-sm border-b border-[#1F1B18]/12">
      <CraftPatternStrip variant="top-border" motion />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 xl:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              handleNavClick('/');
            }
          }}
          aria-label="Lilongwe Centre for Arts and Craft — Home"
          className="whitespace-nowrap shrink-0 py-1"
        >
          <BrandMark variant="dark" showSymbol={false} />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(currentPage, item.pageKey);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    handleNavClick(item.path);
                  }
                }}
                aria-current={active ? 'page' : undefined}
                className={`text-sm font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 border-b-2 ${
                  active
                    ? 'text-[#A8432A] border-[#A8432A]'
                    : 'text-[#1F1B18]/80 border-transparent hover:text-[#1A2E4C] hover:border-[#1A2E4C]/35'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Drawer Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <Button
              href="/programmes"
              onNavigate={handleNavClick}
              variant="primary"
              size="md"
            >
              Explore Programmes
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#1F1B18]/20 text-[#1F1B18] hover:border-[#A8432A] hover:text-[#A8432A] transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible Mobile Navigation Menu */}
      {mobileOpen && (
        <nav
          id="mobile-navigation-drawer"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#1F1B18]/12 bg-[#F4EFE4] px-4 py-5"
        >
          <div className="flex flex-col divide-y divide-[#1F1B18]/10">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(currentPage, item.pageKey);
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                      e.preventDefault();
                      handleNavClick(item.path);
                    }
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`py-3.5 text-base font-medium transition-colors ${
                    active ? 'text-[#A8432A]' : 'text-[#1F1B18]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
          <div className="mt-5 pt-4 border-t border-[#1F1B18]/12">
            <Button
              href="/contact"
              onNavigate={handleNavClick}
              variant="primary"
              size="lg"
              className="w-full"
            >
              Get in Touch
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}
