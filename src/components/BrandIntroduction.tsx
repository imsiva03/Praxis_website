import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { BRAND_INTRO_CONTENT, FALLBACK_MEDIA } from '../data/brandAndNav';
import { ALL_TOURS } from '../data/toursCatalogue';
import { RoyalImage } from './RoyalImage';

interface BrandIntroductionProps {
  onPlanJourney: () => void;
}

interface IntroGalleryPlace {
  id: string;
  title: string;
  location: string;
  tag: string;
  id: string;
  image: string;
  fallback: string;
}

const INTRO_ROTATOR_PLACES: IntroGalleryPlace[] = [
  {
    id: 'taj-mahal',
    title: 'Taj Mahal',
    location: 'Agra, India',
    tag: 'Royal Heritage',
    image:
      'https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=85',
    fallback: FALLBACK_MEDIA.heritage,
  },
  {
    id: 'jaipur-palace',
    title: 'Amber Fort & Palaces',
    location: 'Jaipur, Rajasthan',
    tag: 'Maharaja Circuit',
    image:
      'https://images.unsplash.com/photo-1599661046289-e31897846e41?auto=format&fit=crop&w=1000&q=85',
    fallback: FALLBACK_MEDIA.palace,
  },
  {
    id: 'santorini-greece',
    title: 'Santorini Caldera',
    location: 'Cyclades, Greece',
    tag: 'Mediterranean',
    image:
      'https://images.unsplash.com/photo-1530841377377-3ff06c0ca713?auto=format&fit=crop&w=1000&q=85',
    fallback: FALLBACK_MEDIA.greece,
  },
  {
    id: 'machu-picchu',
    title: 'Machu Picchu Citadel',
    location: 'Cusco, Peru',
    tag: 'World Wonder',
    image:
      'https://images.unsplash.com/photo-1526392060635-9d6019884377?auto=format&fit=crop&w=1000&q=85',
    fallback: FALLBACK_MEDIA.peru,
  },
  {
    id: 'bhutan-himalayas',
    title: 'Tiger’s Nest & Dzongs',
    location: 'Paro, Bhutan',
    tag: 'Himalayan Peace',
    image:
      'https://images.unsplash.com/photo-1553856622-d1b352e9a211?auto=format&fit=crop&w=1000&q=85',
    fallback: FALLBACK_MEDIA.bhutan,
  },
  {
    id: 'maldives-villas',
    title: 'Overwater Lagoon Villas',
    location: 'Maldives Islands',
    tag: 'Coastal Luxury',
    image:
      'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1000&q=85',
    fallback: FALLBACK_MEDIA.beaches,
  },
  {
    id: 'sri-lanka-highlands',
    title: 'Nine Arch Highlands',
    location: 'Ella, Sri Lanka',
    tag: 'Emerald Trails',
    image:
      'https://praxisholidays.com/wp-content/uploads/2022/01/Nine-arched-bridge-Srilanka.jpg',
    fallback: FALLBACK_MEDIA.sriLanka,
  },
];

export const BrandIntroduction: React.FC<BrandIntroductionProps> = ({
  onPlanJourney,
}) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const total = INTRO_ROTATOR_PLACES.length;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (paused || hovered || prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 3000);

    return () => window.clearInterval(timer);
  }, [paused, hovered, total]);

  const stepCarousel = (delta: number) => {
    setActiveIdx((prev) => (prev + delta + total) % total);
  };

  return (
    <section
      id="brand-introduction"
      className="section section--ivory"
      aria-labelledby="intro-heading"
    >
      <div className="container">
        <div className="intro-grid">
          <div data-reveal="up" data-revealed="true">
            <span className="eyebrow">{BRAND_INTRO_CONTENT.eyebrow}</span>
            <h2
              id="intro-heading"
              className="display-h2"
              style={{ marginTop: '1rem', marginBottom: '1rem' }}
            >
              {BRAND_INTRO_CONTENT.primaryHeadline}
            </h2>
            <p className="lead-copy" style={{ marginBottom: '1rem' }}>
              {BRAND_INTRO_CONTENT.primaryLead}
            </p>
            <p className="lead-copy" style={{ fontSize: '1rem' }}>
              {BRAND_INTRO_CONTENT.companyStatement}
            </p>

            <div className="intro-manifesto-stack">
              {BRAND_INTRO_CONTENT.manifestoBlocks.map((block) => (
                <div key={block.title} className="intro-manifesto-card">
                  <h3>{block.title}</h3>
                  <p>{block.body}</p>
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.85rem',
                marginBottom: '2.25rem',
              }}
            >
              <button
                type="button"
                className="btn btn--navy"
                onClick={onPlanJourney}
              >
                Plan Your Bespoke Holiday
              </button>
              <a
                href={BRAND_INTRO_CONTENT.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline-dark"
              >
                {BRAND_INTRO_CONTENT.ctaLabel}
                <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="intro-stats-row">
              <div>
                <span className="intro-stat__num">{ALL_TOURS.length}</span>
                <span className="intro-stat__label">Handcrafted Journeys</span>
              </div>
              <div>
                <span className="intro-stat__num">4.9★</span>
                <span className="intro-stat__label">Google Guest Rating</span>
              </div>
              <div>
                <span className="intro-stat__num">IATO</span>
                <span className="intro-stat__label">Accredited Operator</span>
              </div>
              <div>
                <span className="intro-stat__num">50+</span>
                <span className="intro-stat__label">Global Countries</span>
              </div>
            </div>
          </div>

          {/* Right: 3D Auto-Looping Tourist Destination Rotator */}
          <div
            className="intro-rotator-wrap"
            data-reveal="scale"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            <div
              className="intro-rotator-stage"
              role="region"
              aria-label="3D Tourist Destinations Showcase"
            >
              {INTRO_ROTATOR_PLACES.map((place, idx) => {
                let rel = (idx - activeIdx + total) % total;
                if (rel > Math.floor(total / 2)) rel -= total;

                const isCenter = rel === 0;
                const absRel = Math.abs(rel);

                const translateX =
                  rel === 0 ? '-50%' : `calc(-50% + ${rel * (absRel === 1 ? 46 : 36)}%)`;
                const translateY =
                  rel === 0 ? '-50%' : `calc(-50% + ${absRel * 10}px)`;
                const translateZ =
                  rel === 0 ? '60px' : absRel === 1 ? '-75px' : absRel === 2 ? '-165px' : '-260px';
                const rotateY =
                  rel === 0 ? '0deg' : `${-rel * (absRel === 1 ? 22 : 17)}deg`;
                const scale =
                  rel === 0 ? 1.06 : absRel === 1 ? 0.84 : absRel === 2 ? 0.68 : 0.54;
                const opacity =
                  rel === 0 ? 1 : absRel === 1 ? 0.72 : absRel === 2 ? 0.34 : 0;
                const zIndex = 30 - absRel * 8;

                return (
                  <button
                    key={place.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={`intro-rotator-card ${
                      isCenter ? 'intro-rotator-card--active' : ''
                    }`}
                    aria-label={`Highlight ${place.title}, ${place.location}`}
                    aria-current={isCenter ? 'true' : undefined}
                    style={{
                      zIndex,
                      opacity,
                      pointerEvents: absRel >= 3 ? 'none' : 'auto',
                      transform: `translate3d(${translateX}, ${translateY}, ${translateZ}) rotateY(${rotateY}) scale(${scale})`,
                    }}
                  >
                    <RoyalImage
                      src={place.image}
                      fallbackSrc={place.fallback}
                      alt={`${place.title} in ${place.location}`}
                      className="intro-rotator-card__img"
                      lazy
                    />
                    <div className="intro-rotator-card__scrim" aria-hidden="true" />
                    <div className="intro-rotator-card__caption">
                      <span className="intro-rotator-card__tag">{place.tag}</span>
                      <strong className="intro-rotator-card__title">
                        {place.title}
                      </strong>
                      <span className="intro-rotator-card__loc">
                        {place.location}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="intro-rotator-controls">
              <button
                type="button"
                className="intro-rotator-btn"
                aria-label="Previous tourist destination"
                onClick={() => stepCarousel(-1)}
              >
                <ChevronLeft size={16} />
              </button>

              <div className="intro-rotator-dots">
                {INTRO_ROTATOR_PLACES.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    className={`intro-rotator-dot ${
                      idx === activeIdx ? 'intro-rotator-dot--active' : ''
                    }`}
                    aria-label={`Show ${p.title}`}
                    onClick={() => setActiveIdx(idx)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="intro-rotator-btn"
                aria-label="Next tourist destination"
                onClick={() => stepCarousel(1)}
              >
                <ChevronRight size={16} />
              </button>

              <button
                type="button"
                className="intro-rotator-btn"
                aria-label={
                  paused
                    ? 'Play 3D destination rotation'
                    : 'Pause 3D destination rotation'
                }
                onClick={() => setPaused((p) => !p)}
              >
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
