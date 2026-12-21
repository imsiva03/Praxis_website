import React from 'react';
import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { TourPackageItem } from '../data/toursCatalogue';
import { RoyalImage } from './RoyalImage';

interface TourCardProps {
  tour: TourPackageItem;
  onInspect: (tour: TourPackageItem) => void;
  showScopeTag?: boolean;
}

export const TourCard: React.FC<TourCardProps> = ({
  tour,
  onInspect,
  showScopeTag = true,
}) => {
  return (
    <article className="tour-card">
      <div className="tour-card__media">
        <RoyalImage
          src={tour.image}
          fallbackSrc={tour.fallbackImage}
          alt={`${tour.title} covering ${tour.destinations}`}
          lazy
        />
        {showScopeTag && (
          <span className="tour-card__tag">
            {tour.scope === 'Domestic India' ? 'India Signature' : tour.primaryCountry}
          </span>
        )}
      </div>

      <div className="tour-card__body">
        <h3 className="tour-card__title">{tour.title}</h3>

        <p
          className="tour-card__dest"
          style={{ display: 'flex', alignItems: 'flex-start', gap: '0.38rem' }}
        >
          <MapPin size={15} style={{ flexShrink: 0, marginTop: '0.18rem', color: 'var(--bronze-ink)' }} />
          <span>{tour.destinations}</span>
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.45rem',
            fontSize: '0.8125rem',
            color: 'var(--charcoal-muted)',
          }}
        >
          <Clock size={14} style={{ color: 'var(--bronze-ink)' }} />
          <span>{tour.duration}</span>
        </div>

        <div className="tour-card__footer">
          <div>
            <span
              style={{
                display: 'block',
                fontSize: '0.7rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: 'var(--charcoal-muted)',
              }}
            >
              Starting From
            </span>
            <strong
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.15rem',
                color: 'var(--navy)',
              }}
            >
              {tour.price}
            </strong>
          </div>

          <div style={{ display: 'flex', gap: '0.4rem' }}>
            <button
              type="button"
              className="btn btn--navy"
              style={{ minHeight: '38px', padding: '0.4rem 0.9rem', fontSize: '0.8rem' }}
              onClick={() => onInspect(tour)}
            >
              View
            </button>
            <a
              href={tour.praxisUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline-dark"
              style={{ minHeight: '38px', padding: '0.4rem 0.65rem' }}
              aria-label={`Open ${tour.title} on Praxis Holidays website`}
            >
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
};
