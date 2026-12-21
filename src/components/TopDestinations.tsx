import React, { useState } from 'react';
import { ArrowUpRight, Compass } from 'lucide-react';
import {
  PRAXIS_EXPERIENCES,
  TOP_DESTINATIONS_LIST,
} from '../data/brandAndNav';
import { MonthCode } from '../data/calendarData';
import { RoyalImage } from './RoyalImage';

interface TopDestinationsProps {
  onSelectDestination: (country: string, preferredMonth?: MonthCode) => void;
  onSelectExperience: (experienceName: string) => void;
}

export const TopDestinations: React.FC<TopDestinationsProps> = ({
  onSelectDestination,
  onSelectExperience,
}) => {
  const [activeExpIdx, setActiveExpIdx] = useState(0);
  const currentExp = PRAXIS_EXPERIENCES[activeExpIdx];

  return (
    <section
      id="top-destinations"
      className="section section--ivory"
      aria-labelledby="top-dest-heading"
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
          data-reveal="up"
        >
          <div style={{ maxWidth: '640px' }}>
            <span className="eyebrow">Signature Countries</span>
            <h2
              id="top-dest-heading"
              className="display-h2"
              style={{ marginTop: '0.85rem', marginBottom: '0.75rem' }}
            >
              Explore Top <em>Destinations</em>
            </h2>
            <p className="lead-copy">
              Six signature regions highlighted by our travel specialists — from Royal India and
              Sri Lanka’s misty highlands to South Africa, Bhutan, Peru, and Mediterranean Greece.
            </p>
          </div>

          <a
            href="https://praxisholidays.com/destinations/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-dark"
          >
            All Destinations
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Asymmetric Baklava-Inspired 6-Destination Gallery */}
        <div className="destinations-bento">
          {TOP_DESTINATIONS_LIST.map((dest, idx) => (
            <article
              key={dest.id}
              className={`dest-tile dest-tile--${idx}`}
              data-reveal="scale"
            >
              <RoyalImage
                src={dest.image}
                fallbackSrc={dest.fallbackImage}
                alt={dest.imageAlt}
                className="dest-tile__img"
                lazy
              />
              <div className="dest-tile__overlay" aria-hidden="true" />
              <div className="dest-tile__content">
                <div>
                  <span className="dest-tile__region">
                    {dest.region} • {dest.placesLabel}
                  </span>
                  <h3 className="dest-tile__name">{dest.name}</h3>
                  <p className="dest-tile__tagline">{dest.editorialTagline}</p>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {dest.id !== 'greece' && (
                    <button
                      type="button"
                      className="btn btn--gold"
                      style={{ minHeight: '40px', padding: '0.45rem 1rem', fontSize: '0.8125rem' }}
                      onClick={() => onSelectDestination(dest.name, dest.preferredMonth)}
                    >
                      <Compass size={15} />
                      View Tours
                    </button>
                  )}
                  <a
                    href={dest.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-light"
                    style={{ minHeight: '40px', padding: '0.45rem 1rem', fontSize: '0.8125rem' }}
                  >
                    Explore {dest.name}
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Baklava Interactive Hover-Thumbnail Experience Index */}
        <div className="experiences-block" id="experiences-index">
          <div>
            <span className="eyebrow">Experience-Led Travel</span>
            <h3
              className="display-h2"
              style={{
                fontSize: 'clamp(1.65rem, 1.25rem + 1.5vw, 2.5rem)',
                marginTop: '0.85rem',
                marginBottom: '1.5rem',
              }}
            >
              Curated Around Your <em>Travel Style</em>
            </h3>

            <div className="experience-rows" role="list">
              {PRAXIS_EXPERIENCES.map((exp, idx) => (
                <button
                  key={exp.id}
                  type="button"
                  role="listitem"
                  className={`experience-row ${
                    idx === activeExpIdx ? 'experience-row--active' : ''
                  }`}
                  onMouseEnter={() => setActiveExpIdx(idx)}
                  onFocus={() => setActiveExpIdx(idx)}
                  onClick={() => onSelectExperience(exp.name)}
                >
                  <div>
                    <span className="experience-row__name">{exp.name}</span>
                    <p className="experience-row__tagline">{exp.tagline}</p>
                  </div>
                  <ArrowUpRight size={18} style={{ flexShrink: 0, color: 'var(--bronze-ink)' }} />
                </button>
              ))}
            </div>
          </div>

          <aside className="experience-preview-card" aria-live="polite">
            <RoyalImage
              src={currentExp.image}
              fallbackSrc={currentExp.fallbackImage}
              alt={`${currentExp.name} luxury experience by Praxis Holidays`}
              className="experience-preview-card__img"
              lazy
            />
            <div className="experience-preview-card__body">
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                }}
              >
                {currentExp.tourCountLabel}
              </span>
              <h4
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  fontWeight: 500,
                  color: 'var(--white)',
                  marginBlock: '0.4rem 0.65rem',
                }}
              >
                {currentExp.name}
              </h4>
              <p
                style={{
                  fontSize: '0.9375rem',
                  color: 'rgba(248, 246, 240, 0.82)',
                  marginBottom: '1.35rem',
                }}
              >
                {currentExp.tagline}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                <button
                  type="button"
                  className="btn btn--gold"
                  style={{ minHeight: '42px', padding: '0.45rem 1.15rem', fontSize: '0.84rem' }}
                  onClick={() => onSelectExperience(currentExp.name)}
                >
                  Filter Matching Tours
                </button>
                <a
                  href={currentExp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-light"
                  style={{ minHeight: '42px', padding: '0.45rem 1rem', fontSize: '0.84rem' }}
                >
                  Open Live Page
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};
