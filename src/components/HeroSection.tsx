import React, { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';
import {
  FALLBACK_MEDIA,
  HERO_CONTENT,
  HERO_FLOATING_SLIDES,
} from '../data/brandAndNav';
import { RoyalImage } from './RoyalImage';

interface HeroSectionProps {
  onPlanJourney: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onPlanJourney }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_FLOATING_SLIDES.length);
    }, 5600);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="hero-section"
      aria-label="Praxis Holidays Featured Journeys"
    >
      {/* Open Bright Full-Screen Cross-fading Destination Scenery */}
      <div className="hero-backdrop-layer" aria-hidden="true">
        {HERO_FLOATING_SLIDES.map((slide, idx) => (
          <div
            key={slide.id}
            className={`hero-backdrop-slide ${
              idx === activeIndex ? 'hero-backdrop-slide--active' : ''
            }`}
          >
            <RoyalImage
              src={slide.backdropImage}
              fallbackSrc={FALLBACK_MEDIA.palace}
              alt={slide.imageAlt}
              priority={idx === 0 ? 'high' : 'low'}
              lazy={false}
            />
          </div>
        ))}
      </div>

      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-grid hero-grid--spotlight">
        {/* Top-Left Clean Editorial Typography */}
        <div className="hero-copy">
          <span className="hero-eyebrow">{HERO_CONTENT.eyebrow}</span>

          <h1 className="hero-h1">
            Discover the World with a <em>Touch of Luxury</em>
          </h1>

          <p className="hero-support">{HERO_CONTENT.supportingText}</p>
        </div>

        {/* Bottom-Right Hero CTAs */}
        <div className="hero-spotlight-col">
          <div className="hero-cta-row hero-cta-row--right">
            <a href="#top-destinations" className="btn btn--gold">
              <Compass size={17} />
              {HERO_CONTENT.primaryCta}
            </a>

            <button
              type="button"
              className="btn btn--outline-light"
              onClick={onPlanJourney}
            >
              {HERO_CONTENT.secondaryCta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
