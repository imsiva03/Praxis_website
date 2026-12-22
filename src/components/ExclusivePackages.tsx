import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react';
import {
  FEATURED_HOLIDAY_PACKAGES,
  TourPackageItem,
} from '../data/toursCatalogue';
import { RoyalImage } from './RoyalImage';
import { TourCard } from './TourCard';

interface ExclusivePackagesProps {
  onInspectTour: (tour: TourPackageItem) => void;
  onEnquireTour: (tour: TourPackageItem) => void;
}

export const ExclusivePackages: React.FC<ExclusivePackagesProps> = ({
  onInspectTour,
  onEnquireTour,
}) => {
  const [viewMode, setViewMode] = useState<'stack' | 'grid'>('grid');
  const [activeCardIdx, setActiveCardIdx] = useState(0);
  const [hoverPaused, setHoverPaused] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const dragStateRef = useRef<{ active: boolean; startX: number; startScroll: number }>({
    active: false,
    startX: 0,
    startScroll: 0,
  });
  const loopPackages = [...FEATURED_HOLIDAY_PACKAGES, ...FEATURED_HOLIDAY_PACKAGES];

  useEffect(() => {
    if (viewMode !== 'grid') return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || hoverPaused || isDragging) return;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(48, now - lastTime);
      lastTime = now;
      const el = viewportRef.current;
      if (el) {
        const half = el.scrollWidth / 2;
        if (half > 0) {
          el.scrollLeft += dt * 0.055;
          if (el.scrollLeft >= half) {
            el.scrollLeft -= half;
          }
        }
      }
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [viewMode, hoverPaused, isDragging]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    const el = viewportRef.current;
    if (!el) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScroll: el.scrollLeft,
    };
    setIsDragging(true);
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const el = viewportRef.current;
    if (!el) return;
    const dx = e.clientX - dragStateRef.current.startX;
    let nextScroll = dragStateRef.current.startScroll - dx;
    const half = el.scrollWidth / 2;
    if (half > 0) {
      if (nextScroll < 0) nextScroll += half;
      if (nextScroll >= half) nextScroll -= half;
    }
    el.scrollLeft = nextScroll;
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    const el = viewportRef.current;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  const stepPackages = (direction: -1 | 1) => {
    const el = viewportRef.current;
    if (!el) return;
    const half = el.scrollWidth / 2;
    if (direction < 0 && el.scrollLeft < 340 && half > 0) {
      el.scrollLeft += half;
    } else if (direction > 0 && half > 0 && el.scrollLeft + 340 >= half) {
      el.scrollLeft -= half;
    }
    el.scrollBy({ left: direction * 336, behavior: 'smooth' });
  };

  const scrollToStackedCard = (index: number, id: string) => {
    setActiveCardIdx(index);
    const target = document.getElementById(`stacked-pkg-${id}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section
      id="exclusive-packages"
      className="section section--navy"
      aria-labelledby="exclusive-packages-heading"
    >
      <div className="container">
        <div className="packages-header" data-reveal="up">
          <div style={{ maxWidth: '660px' }}>
            <span className="eyebrow">Featured Holiday Collection</span>
            <h2
              id="exclusive-packages-heading"
              className="display-h2"
              style={{ marginTop: '0.85rem', marginBottom: '0.85rem' }}
            >
              Exclusive Holiday <em>Packages</em>
            </h2>
            <p className="lead-copy">
              All {FEATURED_HOLIDAY_PACKAGES.length} flagship itineraries from the live Praxis
              Holidays showcase — complete with authentic destinations covered, transparent starting
              INR pricing, and private concierge customisation.
            </p>
          </div>

          <div className="view-mode-switch" role="group" aria-label="Featured packages layout">
            <button
              type="button"
              className={`view-mode-btn ${viewMode === 'stack' ? 'view-mode-btn--active' : ''}`}
              onClick={() => setViewMode('stack')}
            >
              Interactive Deck
            </button>
            <button
              type="button"
              className={`view-mode-btn ${viewMode === 'grid' ? 'view-mode-btn--active' : ''}`}
              onClick={() => setViewMode('grid')}
            >
              Gallery Grid ({FEATURED_HOLIDAY_PACKAGES.length})
            </button>
          </div>
        </div>

        {viewMode === 'stack' ? (
          <div className="stacked-deck-layout">
            <div className="stacked-index-col">
              {FEATURED_HOLIDAY_PACKAGES.map((pkg, idx) => (
                <button
                  key={pkg.id}
                  type="button"
                  className={`stacked-index-btn ${
                    activeCardIdx === idx ? 'stacked-index-btn--active' : ''
                  }`}
                  onClick={() => scrollToStackedCard(idx, pkg.id)}
                >
                  <div>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '0.7rem',
                        letterSpacing: '0.14em',
                        color: 'var(--gold)',
                        textTransform: 'uppercase',
                      }}
                    >
                      {String(idx + 1).padStart(2, '0')} • {pkg.primaryCountry}
                    </span>
                    <span className="stacked-index-btn__title">{pkg.title}</span>
                  </div>
                  <span className="stacked-index-btn__meta">{pkg.price}</span>
                </button>
              ))}
            </div>

            <div className="stacked-cards-track">
              {FEATURED_HOLIDAY_PACKAGES.map((pkg, idx) => (
                <article
                  key={pkg.id}
                  id={`stacked-pkg-${pkg.id}`}
                  className="stack-trip-card"
                  onMouseEnter={() => setActiveCardIdx(idx)}
                >
                  <div className="stack-trip-card__media">
                    <RoyalImage
                      src={pkg.image}
                      fallbackSrc={pkg.fallbackImage}
                      alt={`${pkg.title} — ${pkg.destinations}`}
                      lazy
                    />
                    <span className="stack-trip-card__num">
                      {String(idx + 1).padStart(2, '0')} /{' '}
                      {String(FEATURED_HOLIDAY_PACKAGES.length).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="stack-trip-card__body">
                    <div>
                      <h3 className="stack-trip-card__title">{pkg.title}</h3>
                      <p
                        className="stack-trip-card__dest"
                        style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem' }}
                      >
                        <MapPin size={15} style={{ flexShrink: 0, marginTop: '0.2rem' }} />
                        <span>{pkg.destinations}</span>
                      </p>
                      <p className="stack-trip-card__desc">{pkg.editorialSummary}</p>
                    </div>

                    <div>
                      <div className="stack-trip-card__price-row">
                        <div>
                          <span
                            style={{
                              display: 'block',
                              fontSize: '0.72rem',
                              letterSpacing: '0.12em',
                              textTransform: 'uppercase',
                              color: 'var(--charcoal-muted)',
                            }}
                          >
                            Starting Price
                          </span>
                          <strong className="price-figure">{pkg.price}</strong>
                        </div>

                        <span
                          className="duration-badge"
                          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
                        >
                          <Clock size={14} />
                          {pkg.duration}
                        </span>
                      </div>

                      <div className="card-action-pair">
                        <button
                          type="button"
                          className="btn btn--navy"
                          style={{ minHeight: '42px', padding: '0.45rem 1.15rem', fontSize: '0.84rem' }}
                          onClick={() => onInspectTour(pkg)}
                        >
                          Itinerary Highlights
                        </button>
                        <button
                          type="button"
                          className="btn btn--outline-dark"
                          style={{ minHeight: '42px', padding: '0.45rem 1.05rem', fontSize: '0.84rem' }}
                          onClick={() => onEnquireTour(pkg)}
                        >
                          Tailor Package
                        </button>
                        <a
                          href={pkg.praxisUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--outline-dark"
                          style={{ minHeight: '42px', padding: '0.45rem 0.75rem' }}
                          aria-label={`View ${pkg.title} on Praxis Holidays`}
                        >
                          <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : (
          <div
            className="packages-marquee-shell"
            onMouseEnter={() => setHoverPaused(true)}
            onMouseLeave={() => setHoverPaused(false)}
          >
            <div className="packages-marquee-nav">
              <span className="packages-marquee-hint">
                Drag or swipe to browse • Hover to pause
              </span>
              <div style={{ display: 'inline-flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  className="packages-nav-btn"
                  aria-label="Scroll packages left"
                  onClick={() => stepPackages(-1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  className="packages-nav-btn"
                  aria-label="Scroll packages right"
                  onClick={() => stepPackages(1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            <div
              ref={viewportRef}
              className={`packages-marquee-viewport ${
                isDragging ? 'packages-marquee-viewport--dragging' : ''
              }`}
              aria-label="Exclusive holiday packages single-row carousel"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerEnd}
              onPointerCancel={handlePointerEnd}
            >
              <div className="packages-marquee-track" role="list">
                {loopPackages.map((pkg, idx) => (
                  <div
                    key={`${pkg.id}-${idx}`}
                    className="packages-marquee-item"
                    role="listitem"
                    aria-hidden={idx >= FEATURED_HOLIDAY_PACKAGES.length}
                  >
                    <TourCard tour={pkg} onInspect={onInspectTour} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
