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
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 8);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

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
    <header
      className={`sticky top-0 z-40 backdrop-blur-sm border-b border-[#1F1B18]/12 transition-[background-color,box-shadow] duration-300 ease-out ${
        scrolled
          ? 'bg-[#F4EFE4]/98 shadow-[0_6px_20px_rgba(31,27,24,0.06)]'
          : 'bg-[#F4EFE4]/95'
      }`}
    >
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
          className="flex-1 min-w-0 py-1 max-w-[240px] sm:max-w-[280px] lg:max-w-none"
        >
          <BrandMark
            variant="dark"
            showSymbol={false}
            label="Lilongwe Centre for Arts and Craft"
            labelClassName="text-[16px] leading-[1.08] sm:text-[17px] sm:leading-tight lg:text-base xl:text-lg"
          />
        </a>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex items-center gap-5 xl:gap-7"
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
          <div className="hidden xl:block">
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
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-sm border border-[#1F1B18]/20 text-[#1F1B18] hover:border-[#A8432A] hover:text-[#A8432A] transition-colors cursor-pointer"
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
      <div
        id="mobile-navigation-drawer"
        className={`xl:hidden max-h-0 overflow-hidden border-[#1F1B18]/12 bg-[#F4EFE4] transition-[max-height,opacity,border-width] duration-300 ease-in-out ${
          mobileOpen
            ? 'max-h-[calc(100dvh-4rem)] overflow-y-auto opacity-100 border-t'
            : 'opacity-0 border-t-0'
        }`}
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
      >
        <nav
          aria-label="Mobile navigation"
          className="px-4"
        >
          <div className={`py-5 transition-transform duration-300 ease-out ${mobileOpen ? 'translate-y-0' : '-translate-y-2'}`}>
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
          </div>
        </nav>
      </div>
    </header>
  );
}
