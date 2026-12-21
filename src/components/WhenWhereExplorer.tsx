import React, { useMemo, useRef, useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight, Globe } from 'lucide-react';
import { CALENDAR_MONTHS, MonthCode } from '../data/calendarData';
import { ALL_TOURS, TourPackageItem } from '../data/toursCatalogue';
import { TourCard } from './TourCard';

interface WhenWhereExplorerProps {
  selectedMonth: MonthCode;
  selectedCountry: string;
  onMonthChange: (month: MonthCode) => void;
  onCountryChange: (country: string) => void;
  onInspectTour: (tour: TourPackageItem) => void;
}

export const WhenWhereExplorer: React.FC<WhenWhereExplorerProps> = ({
  selectedMonth,
  selectedCountry,
  onMonthChange,
  onCountryChange,
  onInspectTour,
}) => {
  const railRef = useRef<HTMLDivElement | null>(null);
  const [fadeLeft, setFadeLeft] = useState(0);
  const [fadeRight, setFadeRight] = useState(44);

  const monthData = useMemo(
    () =>
      CALENDAR_MONTHS.find((m) => m.code === selectedMonth) ??
      CALENDAR_MONTHS[11],
    [selectedMonth]
  );

  const matchingTours = useMemo(() => {
    return ALL_TOURS.filter((tour) => {
      const monthMatch = tour.idealMonths.includes(monthData.code);
      if (!monthMatch) return false;
      if (selectedCountry === 'All') return true;
      return (
        tour.primaryCountry === selectedCountry ||
        tour.countries.includes(selectedCountry)
      );
    });
  }, [monthData.code, selectedCountry]);

  const handleRailScroll = () => {
    const el = railRef.current;
    if (!el) return;
    setFadeLeft(el.scrollLeft > 12 ? 32 : 0);
    setFadeRight(el.scrollLeft + el.clientWidth >= el.scrollWidth - 12 ? 0 : 44);
  };

  const scrollRail = (direction: -1 | 1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 360, behavior: 'smooth' });
  };

  return (
    <section
      id="when-where"
      className="section section--beige"
      aria-labelledby="when-where-heading"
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
          <div style={{ maxWidth: '680px' }}>
            <span className="eyebrow">Seasonal Editorial Calendar</span>
            <h2
              id="when-where-heading"
              className="display-h2"
              style={{ marginTop: '0.85rem', marginBottom: '0.75rem' }}
            >
              When &amp; Where to <em>Travel</em>
            </h2>
            <p className="lead-copy">
              Select a month from January to December to explore exact destination counts across the
              Praxis Holidays calendar and uncover the finest places to visit in peak season.
            </p>
          </div>

          <a
            href={`https://praxisholidays.com/when-where/?month=${monthData.code}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--outline-dark"
          >
            <Calendar size={16} />
            Live {monthData.fullName} Calendar
          </a>
        </div>

        {/* 12-Month Selector Strip */}
        <div
          className="month-selector-bar"
          role="tablist"
          aria-label="Travel Calendar Months"
        >
          {CALENDAR_MONTHS.map((m) => {
            const isSelected = m.code === monthData.code;
            return (
              <button
                key={m.code}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`month-pill ${isSelected ? 'month-pill--active' : ''}`}
                onClick={() => {
                  onMonthChange(m.code);
                  onCountryChange('All');
                }}
              >
                <span className="month-pill__code">{m.code}</span>
                <span className="month-pill__count">{m.placesCount} Places</span>
              </button>
            );
          })}
        </div>

        {/* Editorial Month Stage */}
        <div className="calendar-stage-box">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              gap: '1rem',
              alignItems: 'center',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                  color: 'var(--bronze-ink)',
                }}
              >
                {monthData.fullName} • {monthData.placesCount} Places Across{' '}
                {monthData.destinationCounts.length} Countries
              </span>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(1.1rem, 1rem + 0.4vw, 1.35rem)',
                  color: 'var(--navy)',
                  marginTop: '0.35rem',
                }}
              >
                {monthData.seasonHighlight}
              </p>
            </div>
          </div>

          {/* Country Filter Pills with authentic Praxis counts */}
          <div
            className="calendar-country-chips"
            role="group"
            aria-label={`Countries for ${monthData.fullName}`}
          >
            <button
              type="button"
              className={`country-chip ${selectedCountry === 'All' ? 'country-chip--active' : ''}`}
              onClick={() => onCountryChange('All')}
            >
              All ({matchingTours.length} Seasonal Itineraries)
            </button>

            {monthData.destinationCounts.map((dc) => (
              <button
                key={dc.country}
                type="button"
                className={`country-chip ${
                  selectedCountry === dc.country ? 'country-chip--active' : ''
                }`}
                onClick={() => onCountryChange(dc.country)}
              >
                {dc.country} ({dc.count})
              </button>
            ))}
          </div>

          {/* Horizontal Snap Carousel of Seasonal Matches */}
          <div className="rail-controls-row">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.875rem',
                fontWeight: 600,
                color: 'var(--navy)',
              }}
            >
              <Globe size={16} style={{ color: 'var(--bronze-ink)' }} />
              {matchingTours.length} curated packages available in {monthData.fullName}
              {selectedCountry !== 'All' ? ` for ${selectedCountry}` : ''}
            </span>

            <div className="scroller-nav-btns">
              <button
                type="button"
                className="round-nav-btn"
                aria-label="Scroll seasonal tours left"
                onClick={() => scrollRail(-1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="round-nav-btn"
                aria-label="Scroll seasonal tours right"
                onClick={() => scrollRail(1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="horizontal-scroller"
            onScroll={handleRailScroll}
            style={
              {
                '--fade-left': `${fadeLeft}px`,
                '--fade-right': `${fadeRight}px`,
              } as React.CSSProperties
            }
          >
            {matchingTours.slice(0, 24).map((tour) => (
              <TourCard key={tour.id} tour={tour} onInspect={onInspectTour} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
