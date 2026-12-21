import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { ALL_TOURS, TourPackageItem } from '../data/toursCatalogue';
import { useDialogControl } from '../hooks/useDialogControl';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInspectTour: (tour: TourPackageItem) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onInspectTour,
}) => {
  const dialogRef = useDialogControl(isOpen, onClose);
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ALL_TOURS.slice(0, 8);
    return ALL_TOURS.filter((t) =>
      `${t.title} ${t.destinations} ${t.primaryCountry} ${t.continent} ${t.experienceTags.join(' ')}`
        .toLowerCase()
        .includes(q)
    ).slice(0, 14);
  }, [query]);

  return (
    <dialog
      ref={dialogRef}
      className="royal-dialog"
      aria-modal="true"
      aria-label="Search Praxis Holidays Packages"
    >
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
              Instant Catalogue Search
            </span>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: '1.35rem',
                fontWeight: 500,
              }}
            >
              Search All {ALL_TOURS.length} Praxis Journeys
            </h1>
          </div>

          <button
            type="button"
            className="dialog-close-btn"
            aria-label="Close search dialog"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="dialog-body">
          <div style={{ position: 'relative', marginBottom: '1.25rem' }}>
            <label htmlFor="modal-search-input" className="sr-only">
              Search destinations or tour names
            </label>
            <Search
              size={18}
              style={{
                position: 'absolute',
                left: '0.9rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--charcoal-muted)',
              }}
            />
            <input
              id="modal-search-input"
              type="search"
              autoFocus
              className="royal-input"
              style={{ paddingLeft: '2.6rem' }}
              placeholder="Search Peru, Kenya, Kyoto, Rajasthan, Honeymoon..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gap: '0.65rem' }}>
            {results.map((tour) => (
              <div
                key={tour.id}
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  padding: '0.85rem 1rem',
                  background: 'var(--white)',
                  borderRadius: 'var(--radius-md)',
                  border: 'var(--border-ivory)',
                }}
              >
                <div>
                  <strong style={{ display: 'block', color: 'var(--navy)' }}>
                    {tour.title}
                  </strong>
                  <span style={{ fontSize: '0.8125rem', color: 'var(--charcoal-muted)' }}>
                    {tour.destinations} • {tour.duration} • {tour.price}
                  </span>
                </div>

                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <button
                    type="button"
                    className="btn btn--navy"
                    style={{ minHeight: '36px', padding: '0.3rem 0.85rem', fontSize: '0.8rem' }}
                    onClick={() => {
                      onClose();
                      onInspectTour(tour);
                    }}
                  >
                    Highlights
                  </button>
                  <a
                    href={tour.praxisUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-dark"
                    style={{ minHeight: '36px', padding: '0.3rem 0.65rem' }}
                    aria-label={`Open ${tour.title} on Praxis Holidays`}
                  >
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </dialog>
  );
};
