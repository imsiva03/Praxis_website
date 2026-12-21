import { useEffect } from 'react';

/**
 * Progressive scroll-reveal observer for sections and staggered cards.
 * Uses a CSS Scroll-Driven Animation enhancement where supported, with
 * IntersectionObserver fallback so content never stays hidden.
 */
export function useScrollReveal() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

    if (prefersReduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.setAttribute('data-revealed', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-revealed', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.01,
        rootMargin: '120px 0px 80px 0px',
      }
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        el.setAttribute('data-revealed', 'true');
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);
}
