import React, { useState } from 'react';
import { ArrowUpRight, BadgeCheck, Star, X } from 'lucide-react';
import { BRAND_IDENTITY, CLIENT_TESTIMONIALS, TestimonialReview } from '../data/brandAndNav';

const GoogleMark: React.FC = () => (
  <span className="review-card__google-badge" aria-hidden="true" title="Google Review">
    <svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  </span>
);

export const TestimonialsSection: React.FC = () => {
  const [hoverPaused, setHoverPaused] = useState(false);
  const [selectedReview, setSelectedReview] = useState<TestimonialReview | null>(null);
  const [failedAvatars, setFailedAvatars] = useState<{ [id: string]: boolean }>({});

  const isPaused = hoverPaused || selectedReview !== null;
  const loopReviews = [...CLIENT_TESTIMONIALS, ...CLIENT_TESTIMONIALS];

  const handleAvatarError = (reviewId: string) => {
    setFailedAvatars((prev) => ({ ...prev, [reviewId]: true }));
  };

  return (
    <section
      id="testimonials"
      className="section section--navy"
      aria-labelledby="testimonials-heading"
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
            <span className="eyebrow">Authentic Guest Experiences</span>
            <h2
              id="testimonials-heading"
              className="display-h2"
              style={{ marginTop: '0.85rem', marginBottom: '0.75rem' }}
            >
              See Our <em>Client Reviews</em>
            </h2>
            <p className="lead-copy">
              Verified 5-star Google reviews from Praxis Holidays travellers preserved word-for-word
              — hover over any comment to pause and read at your pace.
            </p>
          </div>

          <a
            href={BRAND_IDENTITY.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.85rem',
              padding: '0.65rem 1.15rem',
              background: 'rgba(255, 255, 255, 0.96)',
              color: 'var(--navy)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <img
              src={BRAND_IDENTITY.googleRatingBadgeUrl}
              alt="Google 4.9 Rating Badge"
              width={30}
              height={30}
              loading="lazy"
            />
            <div>
              <div
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                }}
              >
                Verified Google Reviews
              </div>
              <div style={{ fontSize: '0.75rem', color: '#4B5563' }}>
                Read all verified reviews
              </div>
            </div>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>

      <div
        className="review-marquee-viewport"
        aria-label="Client reviews continuous carousel"
        onMouseEnter={() => setHoverPaused(true)}
        onMouseLeave={() => setHoverPaused(false)}
      >
        <div
          className={`review-marquee-track ${isPaused ? 'review-marquee-track--paused' : ''}`}
          role="list"
        >
          {loopReviews.map((item, idx) => {
            const isDuplicate = idx >= CLIENT_TESTIMONIALS.length;
            const showImage = Boolean(item.avatarUrl) && !failedAvatars[item.id];

            return (
              <article
                key={`${item.id}-${idx}`}
                className="review-loop-card"
                role="listitem"
                aria-hidden={isDuplicate}
                onMouseEnter={() => setHoverPaused(true)}
                onMouseLeave={() => setHoverPaused(false)}
              >
                <div className="review-loop-card__avatar-wrap">
                  {showImage ? (
                    <img
                      src={item.avatarUrl}
                      alt={item.customerName}
                      className="review-loop-card__avatar"
                      loading="lazy"
                      onError={() => handleAvatarError(item.id)}
                    />
                  ) : (
                    <div className="review-loop-card__avatar" aria-hidden="true">
                      {item.initials}
                    </div>
                  )}
                  <GoogleMark />
                </div>

                <div className="review-loop-card__meta">
                  <h3 className="review-loop-card__name">{item.customerName}</h3>
                  <span className="review-loop-card__date">{item.dateLabel}</span>
                </div>

                <div className="review-loop-card__stars" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, sIdx) => (
                    <Star key={sIdx} size={15} fill="currentColor" aria-hidden="true" />
                  ))}
                  <BadgeCheck
                    size={16}
                    className="review-loop-card__verified-icon"
                    aria-label="Verified review"
                  />
                </div>

                <div className="review-loop-card__trip">{item.tripHighlight}</div>

                <p className="review-loop-card__text">{item.reviewText}</p>

                <button
                  type="button"
                  className="review-loop-card__readmore"
                  tabIndex={isDuplicate ? -1 : 0}
                  onClick={() => setSelectedReview(item)}
                >
                  Read more
                </button>
              </article>
            );
          })}
        </div>
      </div>

      {selectedReview && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          onClick={() => setSelectedReview(null)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="modal-card__head">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                {selectedReview.avatarUrl && !failedAvatars[selectedReview.id] ? (
                  <img
                    src={selectedReview.avatarUrl}
                    alt={selectedReview.customerName}
                    className="review-avatar"
                    onError={() => handleAvatarError(selectedReview.id)}
                  />
                ) : (
                  <div className="review-avatar" aria-hidden="true">
                    {selectedReview.initials}
                  </div>
                )}
                <div>
                  <h3 id="review-modal-title" style={{ margin: 0, fontSize: '1.25rem' }}>
                    {selectedReview.customerName}
                  </h3>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--muted)' }}>
                    {selectedReview.tripHighlight} • {selectedReview.dateLabel}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close full review"
                onClick={() => setSelectedReview(null)}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  color: 'var(--bronze-ink)',
                  marginBottom: '0.85rem',
                }}
              >
                {Array.from({ length: selectedReview.rating }).map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" aria-hidden="true" />
                ))}
              </div>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.125rem',
                  lineHeight: 1.65,
                  color: 'var(--charcoal)',
                  margin: 0,
                }}
              >
                “{selectedReview.reviewText}”
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
