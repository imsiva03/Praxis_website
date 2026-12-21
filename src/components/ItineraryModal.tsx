import React from 'react';
import { ArrowUpRight, CheckCircle2, Clock, MapPin, X } from 'lucide-react';
import { TourPackageItem } from '../data/toursCatalogue';
import { useDialogControl } from '../hooks/useDialogControl';
import { RoyalImage } from './RoyalImage';

interface ItineraryModalProps {
  tour: TourPackageItem | null;
  onClose: () => void;
  onEnquire: (tour: TourPackageItem) => void;
}

export const ItineraryModal: React.FC<ItineraryModalProps> = ({
  tour,
  onClose,
  onEnquire,
}) => {
  const dialogRef = useDialogControl(Boolean(tour), onClose);

  return (
    <dialog
      ref={dialogRef}
      className="royal-dialog royal-dialog--wide"
      aria-modal="true"
      aria-label={tour?.title ?? 'Itinerary Details'}
    >
      {tour && (
        <div className="dialog-surface">
          <div className="dialog-head">
            <div>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--gold)',
                }}
              >
                {tour.continent} • {tour.scope}
              </span>
              <h1
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.25rem, 1rem + 0.8vw, 1.65rem)',
                  fontWeight: 500,
                  marginTop: '0.2rem',
                }}
              >
                {tour.title}
              </h1>
            </div>

            <button
              type="button"
              className="dialog-close-btn"
              aria-label="Close itinerary dialog"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          </div>

          <div className="dialog-body">
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '1.5rem',
                marginBottom: '1.5rem',
              }}
            >
              <div
                style={{
                  borderRadius: 'var(--radius-lg)',
                  overflow: 'hidden',
                  aspectRatio: '16 / 10',
                }}
              >
                <RoyalImage
                  src={tour.image}
                  fallbackSrc={tour.fallbackImage}
                  alt={tour.title}
                  lazy={false}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                <p
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '0.45rem',
                    fontWeight: 600,
                    color: 'var(--navy)',
                  }}
                >
                  <MapPin size={17} style={{ color: 'var(--bronze-ink)', flexShrink: 0, marginTop: '0.2rem' }} />
                  <span>{tour.destinations}</span>
                </p>

                <p
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--charcoal-muted)',
                  }}
                >
                  <Clock size={16} style={{ color: 'var(--bronze-ink)' }} />
                  <span>{tour.duration}</span>
                </p>

                <div
                  style={{
                    padding: '1rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--beige)',
                  }}
                >
                  <span
                    style={{
                      display: 'block',
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: 'var(--charcoal-muted)',
                    }}
                  >
                    Authentic Starting Price
                  </span>
                  <strong
                    style={{
                      fontFamily: 'var(--font-serif)',
                      fontSize: '1.6rem',
                      color: 'var(--navy)',
                    }}
                  >
                    {tour.price}
                  </strong>
                </div>

                <p style={{ fontSize: '0.9375rem', color: 'var(--charcoal-muted)' }}>
                  {tour.editorialSummary}
                </p>
              </div>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '1.25rem',
                paddingTop: '1.25rem',
                borderTop: 'var(--border-ivory)',
              }}
            >
              <div>
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    color: 'var(--navy)',
                    marginBottom: '0.65rem',
                  }}
                >
                  Signature Highlights
                </h2>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {tour.highlights.map((h) => (
                    <li
                      key={h}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.45rem',
                        fontSize: '0.9rem',
                        color: 'var(--charcoal)',
                      }}
                    >
                      <CheckCircle2 size={15} style={{ color: 'var(--bronze-ink)', flexShrink: 0, marginTop: '0.2rem' }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h2
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.15rem',
                    color: 'var(--navy)',
                    marginBottom: '0.65rem',
                  }}
                >
                  Praxis Concierge Inclusions
                </h2>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
                  {tour.inclusions.map((inc) => (
                    <li
                      key={inc}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.45rem',
                        fontSize: '0.9rem',
                        color: 'var(--charcoal)',
                      }}
                    >
                      <CheckCircle2 size={15} style={{ color: 'var(--navy)', flexShrink: 0, marginTop: '0.2rem' }} />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.85rem',
                marginTop: '1.75rem',
                paddingTop: '1.25rem',
                borderTop: 'var(--border-ivory)',
              }}
            >
              <button
                type="button"
                className="btn btn--gold"
                onClick={() => {
                  onClose();
                  onEnquire(tour);
                }}
              >
                Tailor This Holiday With Praxis
              </button>

              <a
                href={tour.praxisUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--navy"
              >
                Open Full Itinerary on PraxisHolidays.com
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
};
