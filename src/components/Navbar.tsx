import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '../data/site';
import type { PageKey } from '../types/lcac';
import { isNavActive } from '../utils/router';
import { Button } from './Button';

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
    <header className="sticky top-3 z-40 mx-3 max-w-7xl sm:mx-4 xl:mx-auto">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 h-16 xl:h-[72px] flex items-center justify-between gap-4 xl:gap-6 rounded-full bg-[#F2EBDD]/95 backdrop-blur-md border border-[#272522]/12 shadow-lg">
        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex flex-1 items-center justify-center gap-4 2xl:gap-5"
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
                className={`text-[13px] font-medium whitespace-nowrap shrink-0 py-1.5 transition-colors duration-150 border-b-2 ${
                  active
                    ? 'text-[#963F2D] border-[#963F2D]'
                    : 'text-[#272522]/80 border-transparent hover:text-[#272522] hover:border-[#272522]/30'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Drawer Toggle */}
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
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#272522]/20 text-[#272522] hover:border-[#963F2D] hover:text-[#963F2D] transition-colors cursor-pointer"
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
      <nav
        id="mobile-navigation-drawer"
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`absolute inset-x-0 top-full z-50 mt-2 rounded-2xl border border-[#272522]/12 bg-[#F2EBDD] px-4 py-5 shadow-lg transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none xl:hidden pointer-events-auto ${
          mobileOpen
            ? 'visible translate-y-0 opacity-100'
            : 'invisible -translate-y-1 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex flex-col divide-y divide-[#272522]/10">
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
                  active ? 'text-[#963F2D]' : 'text-[#272522]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>
        <div className="mt-5 pt-4 border-t border-[#272522]/12">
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
    </header>
  );
}
