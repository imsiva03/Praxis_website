import React from 'react';
import {
  Award,
  BadgeIndianRupee,
  Compass,
  Headset,
  SlidersHorizontal,
  ArrowUpRight,
} from 'lucide-react';
import { WHY_CHOOSE_CONTENT } from '../data/brandAndNav';
import { RoyalImage } from './RoyalImage';

const iconMap = {
  tailor: SlidersHorizontal,
  price: BadgeIndianRupee,
  advice: Compass,
  support: Headset,
};

export const WhyChooseUs: React.FC = () => {
  return (
    <section
      id="why-praxis"
      className="section section--beige"
      aria-labelledby="why-praxis-heading"
    >
      <div className="container">
        <div className="why-layout">
          <div className="why-sticky-col" data-reveal="up">
            <span className="eyebrow">{WHY_CHOOSE_CONTENT.eyebrow}</span>
            <h2
              id="why-praxis-heading"
              className="display-h2"
              style={{ marginTop: '1rem', marginBottom: '1.1rem' }}
            >
              {WHY_CHOOSE_CONTENT.heading}
            </h2>
            <p className="lead-copy">{WHY_CHOOSE_CONTENT.intro}</p>

            <div className="accreditation-box">
              <div className="accreditation-box__row">
                <RoyalImage
                  src={WHY_CHOOSE_CONTENT.accreditation.iatoBadgeUrl}
                  fallbackSrc={WHY_CHOOSE_CONTENT.accreditation.iconUrl}
                  alt="Indian Association of Tour Operators (IATO) official seal"
                  className="accreditation-box__badge"
                  lazy
                />
                <div>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--bronze-ink)',
                    }}
                  >
                    <Award size={14} />
                    {WHY_CHOOSE_CONTENT.accreditation.title}
                  </span>
                  <p
                    style={{
                      fontSize: '0.9375rem',
                      fontWeight: 500,
                      color: 'var(--navy)',
                      marginTop: '0.25rem',
                    }}
                  >
                    {WHY_CHOOSE_CONTENT.accreditation.description}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '0.6rem',
                  paddingTop: '0.75rem',
                  borderTop: 'var(--border-ivory)',
                }}
              >
                <a
                  href={WHY_CHOOSE_CONTENT.accreditation.iatoVerifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-dark"
                  style={{ minHeight: '40px', padding: '0.4rem 1rem', fontSize: '0.8125rem' }}
                >
                  Verify IATO Membership
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href={WHY_CHOOSE_CONTENT.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--navy"
                  style={{ minHeight: '40px', padding: '0.4rem 1.1rem', fontSize: '0.8125rem' }}
                >
                  {WHY_CHOOSE_CONTENT.ctaLabel}
                </a>
              </div>
            </div>
          </div>

          <div className="why-pillars-grid">
            {WHY_CHOOSE_CONTENT.benefits.map((pillar, idx) => {
              const IconComponent = iconMap[pillar.iconKey];
              return (
                <article
                  key={pillar.id}
                  className="why-card"
                  data-reveal="up"
                  style={{ '--reveal-delay': `${idx * 90}ms` } as React.CSSProperties}
                >
                  <div className="why-card__top">
                    <span className="why-card__icon" aria-hidden="true">
                      <IconComponent size={22} />
                    </span>
                    <span className="why-card__index">{pillar.number}</span>
                  </div>
                  <h3 className="why-card__title">{pillar.title}</h3>
                  <p className="why-card__desc">{pillar.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
