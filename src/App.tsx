import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { ConsentPrompt, hasCurrentSessionConsent } from './components/ConsentPrompt';
import { Navbar } from './components/Navbar';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { NewsPage } from './pages/NewsPage';
import { PartnershipsPage } from './pages/PartnershipsPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ProgrammeDetailPage } from './pages/ProgrammeDetailPage';
import { ProgrammesPage } from './pages/ProgrammesPage';
import { TermsPage } from './pages/TermsPage';
import { AdminPortal } from './pages/AdminPortal.tsx';
import { useScrollReveal } from './hooks/useScrollReveal';
import type { RouteMatch } from './types/lcac';
import { parseRoute } from './utils/router';

export default function App() {
  const [hasConsent, setHasConsent] = useState(hasCurrentSessionConsent);
  const [route, setRoute] = useState<RouteMatch>(() =>
    parseRoute(window.location.pathname)
  );
  useScrollReveal(route.page);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (path: string) => {
    if (path !== window.location.pathname) {
      window.history.pushState({}, '', path);
    }
    setRoute(parseRoute(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (route.page) {
      case 'about':
        return <AboutPage onNavigate={navigate} />;
      case 'programmes':
        return <ProgrammesPage onNavigate={navigate} />;
      case 'programme-detail':
        return (
          <ProgrammeDetailPage
            slug={route.programmeSlug}
            onNavigate={navigate}
          />
        );
      case 'gallery':
        return <GalleryPage />;
      case 'news':
        return <NewsPage onNavigate={navigate} />;
      case 'partnerships':
        return <PartnershipsPage onNavigate={navigate} />;
      case 'contact':
        return <ContactPage />;
      case 'terms':
        return <TermsPage onNavigate={navigate} />;
      case 'privacy':
        return <PrivacyPage onNavigate={navigate} />;
      case 'admin':
        return <AdminPortal onNavigate={navigate} />;
      case 'home':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  const isPolicyReviewPage =
    route.page === 'privacy' || route.page === 'terms';
  const showConsentPrompt = !hasConsent && !isPolicyReviewPage;

  if (route.page === 'admin') {
    return <AdminPortal onNavigate={navigate} />;
  }

  return (
    <>
      <div
        inert={showConsentPrompt}
        aria-hidden={showConsentPrompt}
        className={`min-h-screen flex flex-col bg-[#F4EFE4] text-[#1F1B18] craft-grain ${
          showConsentPrompt ? 'pointer-events-none select-none blur-[2px]' : ''
        }`}
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-sm focus:bg-[#1A2E4C] focus:text-[#F4EFE4] focus:text-sm focus:font-medium"
        >
          Skip to main content
        </a>

        <Navbar
          currentPage={showConsentPrompt ? 'home' : route.page}
          onNavigate={navigate}
        />

        <main id="main-content" className="flex-1">
          {showConsentPrompt ? <HomePage onNavigate={navigate} /> : renderPage()}
        </main>

        <Footer onNavigate={navigate} />
      </div>
      {showConsentPrompt && (
        <>
          <div
            aria-hidden="true"
            className="fixed inset-0 z-[60] bg-[#1F1B18]/10"
          />
          <ConsentPrompt onAccepted={() => setHasConsent(true)} />
        </>
      )}
    </>
  );
}
