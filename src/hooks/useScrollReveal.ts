import { useEffect } from 'react';

const REVEAL_SELECTOR =
  'main section:not([data-no-reveal]), main [data-scroll-reveal]';

export function useScrollReveal(routeKey: string): void {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTOR));

    if (!('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }

    elements.forEach((element, index) => {
      element.classList.add('scroll-reveal');
      element.style.setProperty('--scroll-reveal-delay', `${(index % 3) * 90}ms`);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -6% 0px',
      },
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [routeKey]);
}
