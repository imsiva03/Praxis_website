import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FINAL_ENQUIRY_CONTENT } from '../data/brandAndNav';
import { RoyalImage } from './RoyalImage';

interface FinalEnquiryProps {
  onPlanJourney: () => void;
}

export const FinalEnquiry: React.FC<FinalEnquiryProps> = ({ onPlanJourney }) => {
  return (
    <section
      id="final-enquiry"
      className="final-enquiry-section"
      aria-labelledby="final-enquiry-heading"
    >
      <RoyalImage
        src={FINAL_ENQUIRY_CONTENT.backgroundImage}
        fallbackSrc={FINAL_ENQUIRY_CONTENT.fallbackImage}
        alt={FINAL_ENQUIRY_CONTENT.imageAlt}
        className="final-enquiry-bg parallax-media"
        lazy
      />
      <div className="final-enquiry-scrim" aria-hidden="true" />

      <div className="final-enquiry-content" data-reveal="up">
        <span
          className="eyebrow"
          style={{ color: 'var(--gold-soft)', justifyContent: 'center' }}
        >
          {FINAL_ENQUIRY_CONTENT.eyebrow}
        </span>

        <h2
          id="final-enquiry-heading"
          className="display-h2"
          style={{
            color: 'var(--white)',
            marginBlock: '1.1rem 1rem',
            fontSize: 'clamp(2.1rem, 1.5rem + 2.4vw, 3.6rem)',
          }}
        >
          {FINAL_ENQUIRY_CONTENT.headline}
        </h2>

        <p
          style={{
            fontSize: 'clamp(1.05rem, 0.96rem + 0.4vw, 1.25rem)',
            color: 'rgba(248, 246, 240, 0.9)',
            maxWidth: '54ch',
            marginInline: 'auto',
            marginBottom: '0.65rem',
          }}
        >
          {FINAL_ENQUIRY_CONTENT.supportingText}
        </p>

        <p
          style={{
            fontSize: '0.9rem',
            color: 'var(--gold-soft)',
            marginBottom: '2.1rem',
          }}
        >
          {FINAL_ENQUIRY_CONTENT.originalSubnote}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.85rem' }}>
          <button
            type="button"
            className="btn btn--gold"
            onClick={onPlanJourney}
          >
            {FINAL_ENQUIRY_CONTENT.ctaLabel}
            <ArrowRight size={17} />
          </button>
        </div>
      </div>
    </section>
  );
};
