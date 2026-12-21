import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Menu,
  Search,
  X,
  ArrowUpRight,
} from 'lucide-react';
import {
  BRAND_IDENTITY,
  FOOTER_USEFUL_LINKS,
  MEGA_FEATURED_ITEMS,
  NAV_CONTINENTS,
  PRAXIS_EXPERIENCES,
  PRAXIS_BASE_URL,
} from '../data/brandAndNav';
import { ALL_TOURS } from '../data/toursCatalogue';
import { useDialogControl } from '../hooks/useDialogControl';
import { RoyalImage } from './RoyalImage';

interface SiteHeaderProps {
  onOpenSearch: () => void;
  onOpenPlanner: () => void;
  onSelectContinent: (continent: string) => void;
  onSelectExperience: (expName: string) => void;
}

type MegaKind = 'destinations' | 'tours' | 'experiences' | null;

export const SiteHeader: React.FC<SiteHeaderProps> = ({
  onOpenSearch,
  onOpenPlanner,
  onSelectContinent,
  onSelectExperience,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<MegaKind>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerDialogRef = useDialogControl(mobileOpen, () => setMobileOpen(false));

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 42);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setActiveMega(null);
      }
    };
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveMega(null);
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const toggleMega = (kind: Exclude<MegaKind, null>) => {
    setActiveMega((prev) => (prev === kind ? null : kind));
  };

  const featuredPromo =
    activeMega === 'destinations'
      ? MEGA_FEATURED_ITEMS.destination
      : activeMega === 'tours'
      ? MEGA_FEATURED_ITEMS.tour
      : MEGA_FEATURED_ITEMS.experience;

  return (
    <header
      ref={headerRef}
      className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
    >
      <div className="site-header__inner">
        <a
          href="#top"
          className="brand-pill"
          aria-label="Praxis Holidays — Home"
        >
          <RoyalImage
            src={BRAND_IDENTITY.logoUrl}
            alt="Praxis Holidays — Travel Simplified"
            className="brand-pill__img"
            priority="high"
            lazy={false}
          />
        </a>

        <nav className="header-nav-pill" aria-label="Primary Navigation">
          <div className="header-nav__item">
            <button
              type="button"
              className="header-nav__link"
              aria-expanded={activeMega === 'destinations'}
              onClick={() => toggleMega('destinations')}
            >
              <span>Destinations</span>
              <ChevronDown size={15} />
            </button>
          </div>

          <div className="header-nav__item">
            <button
              type="button"
              className="header-nav__link"
              aria-expanded={activeMega === 'tours'}
              onClick={() => toggleMega('tours')}
            >
              <span>Tours</span>
              <ChevronDown size={15} />
            </button>
          </div>

          <div className="header-nav__item">
            <button
              type="button"
              className="header-nav__link"
              aria-expanded={activeMega === 'experiences'}
              onClick={() => toggleMega('experiences')}
            >
              <span>Experiences</span>
              <ChevronDown size={15} />
            </button>
          </div>

          <a href="#popular-articles" className="header-nav__link">
            Blogs
          </a>

          <a href="#brand-introduction" className="header-nav__link">
            About Us
          </a>

          <a href="#site-footer" className="header-nav__link">
            Contact Us
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-icon-btn"
            aria-label="Search holiday destinations and packages"
            onClick={() => {
              setActiveMega(null);
              onOpenSearch();
            }}
          >
            <Search size={18} />
          </button>

          <button
            type="button"
            className="btn btn--gold header-enquire-btn"
            onClick={() => {
              setActiveMega(null);
              onOpenPlanner();
            }}
          >
            Enquire Now
          </button>

          <button
            type="button"
            className="header-icon-btn mobile-menu-toggle"
            aria-label="Open menu drawer"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </div>

      {/* Desktop MegaMenu Popover */}
      {activeMega && (
        <div
          className="megamenu-panel"
          role="region"
          aria-label={`${activeMega} directory`}
        >
          <div className="megamenu-grid">
            {activeMega !== 'experiences' ? (
              <div>
                <p
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--bronze-ink)',
                    marginBottom: '1rem',
                  }}
                >
                  {activeMega === 'destinations'
                    ? 'Explore Continents & Filter Homepage'
                    : `Browse All ${ALL_TOURS.length} Praxis Holiday Packages`}
                </p>

                <div className="megamenu-continents">
                  {NAV_CONTINENTS.map((cont) => (
                    <div key={cont.label}>
                      <h3 className="megamenu-col__title">{cont.label}</h3>
                      <div className="megamenu-links">
                        {cont.regionKey !== 'Europe' ? (
                          <a
                            href="#top-destinations"
                            onClick={() => {
                              onSelectContinent(cont.regionKey);
                              setActiveMega(null);
                            }}
                          >
                            Explore {cont.label}
                          </a>
                        ) : (
                          <a href="#top-destinations" onClick={() => setActiveMega(null)}>
                            European Collection Overview
                          </a>
                        )}
                        <a
                          href={cont.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Live Praxis {cont.label}
                        </a>
                      </div>
                    </div>
                  ))}
                  <div>
                    <h3 className="megamenu-col__title">All Packages</h3>
                    <div className="megamenu-links">
                      <a
                        href="#exclusive-packages"
                        onClick={() => setActiveMega(null)}
                      >
                        10 Exclusive Highlights
                      </a>
                      <a
                        href={`${PRAXIS_BASE_URL}/tours/`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setActiveMega(null)}
                      >
                        All {ALL_TOURS.length} Handcrafted Tours
                      </a>
                      <a
                        href="#when-where"
                        onClick={() => setActiveMega(null)}
                      >
                        When & Where Calendar
                      </a>
                      <a
                        href={`${PRAXIS_BASE_URL}/tours/`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Full Live Catalogue
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div>
                <p
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: 'var(--bronze-ink)',
                    marginBottom: '1rem',
                  }}
                >
                  Curated by Travel Style
                </p>
                <div className="megamenu-exp-grid">
                  {PRAXIS_EXPERIENCES.map((exp) => (
                    <button
                      key={exp.id}
                      type="button"
                      className="megamenu-exp-chip"
                      onClick={() => {
                        onSelectExperience(exp.name);
                        setActiveMega(null);
                      }}
                    >
                      <span>{exp.name}</span>
                      <ArrowUpRight size={14} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            <aside className="megamenu-featured">
              <RoyalImage
                src={featuredPromo.image}
                fallbackSrc={featuredPromo.fallbackImage}
                alt={featuredPromo.title}
                className="megamenu-featured__img"
                priority="low"
              />
              <div className="megamenu-featured__body">
                <span
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: 'var(--bronze-ink)',
                  }}
                >
                  {featuredPromo.eyebrow}
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.2rem',
                    marginBlock: '0.35rem 0.5rem',
                    color: 'var(--navy)',
                  }}
                >
                  {featuredPromo.title}
                </h4>
                <p
                  style={{
                    fontSize: '0.875rem',
                    color: 'var(--charcoal-muted)',
                    marginBottom: '0.9rem',
                  }}
                >
                  {featuredPromo.description}
                </p>
                <a
                  href={featuredPromo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--navy"
                  style={{ minHeight: '38px', padding: '0.4rem 1rem', fontSize: '0.8125rem' }}
                >
                  Explore Feature
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer (<dialog> top-layer) */}
      <dialog
        ref={drawerDialogRef}
        className="mobile-drawer"
        aria-modal="true"
        aria-label="Mobile Menu"
      >
        <div className="mobile-drawer__head">
          <span
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.2rem',
              color: 'var(--gold-soft)',
            }}
          >
            Praxis Holidays
          </span>
          <button
            type="button"
            className="dialog-close-btn"
            aria-label="Close mobile menu"
            onClick={() => setMobileOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="mobile-drawer__nav">
          <a
            href="#top-destinations"
            className="mobile-drawer__link"
            onClick={() => setMobileOpen(false)}
          >
            <span>Top Destinations</span>
            <ArrowUpRight size={17} />
          </a>
          <a
            href="#exclusive-packages"
            className="mobile-drawer__link"
            onClick={() => setMobileOpen(false)}
          >
            <span>Exclusive Packages</span>
            <ArrowUpRight size={17} />
          </a>
          <a
            href="#when-where"
            className="mobile-drawer__link"
            onClick={() => setMobileOpen(false)}
          >
            <span>When & Where Calendar</span>
            <ArrowUpRight size={17} />
          </a>
          <a
            href={`${PRAXIS_BASE_URL}/tours/`}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-drawer__link"
            onClick={() => setMobileOpen(false)}
          >
            <span>All {ALL_TOURS.length} Tours</span>
            <ArrowUpRight size={17} />
          </a>
          <a
            href="#popular-articles"
            className="mobile-drawer__link"
            onClick={() => setMobileOpen(false)}
          >
            <span>Popular Articles</span>
            <ArrowUpRight size={17} />
          </a>
          <a
            href="#testimonials"
            className="mobile-drawer__link"
            onClick={() => setMobileOpen(false)}
          >
            <span>Client Reviews</span>
            <ArrowUpRight size={17} />
          </a>
          <a
            href="#site-footer"
            className="mobile-drawer__link"
            onClick={() => setMobileOpen(false)}
          >
            <span>Contact Us</span>
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div>
          <p
            style={{
              fontSize: '0.75rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--gold)',
              marginBottom: '0.4rem',
            }}
          >
            Quick Continents
          </p>
          <div className="mobile-drawer__subgrid">
            {NAV_CONTINENTS.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mobile-drawer__chip"
              >
                {c.label}
              </a>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '1.75rem', display: 'grid', gap: '0.75rem' }}>
          <button
            type="button"
            className="btn btn--gold"
            onClick={() => {
              setMobileOpen(false);
              onOpenPlanner();
            }}
          >
            Enquire Now — Plan Journey
          </button>
          <a
            href={FOOTER_USEFUL_LINKS[4].href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-light"
          >
            About Praxis Holidays
          </a>
        </div>
      </dialog>
    </header>
  );
};
