import React, { useEffect, useState } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Compass,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  BRAND_IDENTITY,
  FOOTER_TOP_DESTINATIONS,
  FOOTER_USEFUL_LINKS,
} from '../data/brandAndNav';
import { RoyalImage } from './RoyalImage';

interface SiteFooterProps {
  onOpenQuickContact: () => void;
  onSelectCountry: (country: string) => void;
}

const SocialIcon: React.FC<{ name: 'Facebook' | 'X' | 'LinkedIn' | 'Instagram' }> = ({
  name,
}) => {
  switch (name) {
    case 'Facebook':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M13.5 22v-8.2h2.75l.41-3.2H13.5V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14c-.29-.04-1.3-.14-2.48-.14-2.45 0-4.13 1.5-4.13 4.25v2.35H7.4v3.2h2.78V22h3.32Z" />
        </svg>
      );
    case 'X':
      return (
        <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
        </svg>
      );
    case 'LinkedIn':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.2 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
        </svg>
      );
    case 'Instagram':
      return (
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
  }
};

export const SiteFooter: React.FC<SiteFooterProps> = ({
  onOpenQuickContact,
  onSelectCountry,
}) => {
  const [showFloatingTab, setShowFloatingTab] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingTab(window.scrollY > 420);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer id="site-footer" className="site-footer">
        <div className="site-footer__backdrop" aria-hidden="true">
          <img
            src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80"
            alt=""
            className="site-footer__bg-img"
            loading="lazy"
          />
          <div className="site-footer__scrim" />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          {/* Top Luxury Concierge Strip */}
          <div className="footer-concierge-bar">
            <div>
              <span className="footer-concierge-eyebrow">
                Private Travel Concierge • India &amp; Worldwide
              </span>
              <p className="footer-concierge-lead">
                Bespoke itineraries crafted with firsthand destination expertise.
              </p>
            </div>
            <div className="footer-concierge-actions">
              <button
                type="button"
                className="btn btn--gold"
                style={{ padding: '0.68rem 1.25rem', fontSize: '0.84rem' }}
                onClick={onOpenQuickContact}
              >
                <Compass size={15} />
                Plan a Bespoke Trip
              </button>
              <a
                href={BRAND_IDENTITY.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-whatsapp-btn"
              >
                <MessageCircle size={15} />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          <div className="footer-grid">
            {/* Brand Identity & Accreditations */}
            <div>
              <a href="#top" className="brand-pill" style={{ marginBottom: '1.2rem' }}>
                <RoyalImage
                  src={BRAND_IDENTITY.logoUrl}
                  alt="Praxis Holidays — Travel Simplified"
                  className="brand-pill__img"
                  lazy
                />
              </a>

              <p
                style={{
                  fontSize: '0.92rem',
                  color: 'rgba(248, 246, 240, 0.8)',
                  maxWidth: '34ch',
                  marginBottom: '1rem',
                }}
              >
                Distinguished luxury tour operator in India curating bespoke global and
                domestic holidays under the philosophy — {BRAND_IDENTITY.tagline}.
              </p>

              <p style={{ fontSize: '0.83rem', marginBottom: '1.2rem' }}>
                <a
                  href={BRAND_IDENTITY.llpUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: 'var(--gold-soft)',
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                  }}
                >
                  {BRAND_IDENTITY.llpNumber}
                </a>
              </p>

              <div className="footer-accreditations">
                <a
                  href={BRAND_IDENTITY.iatoVerifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-accreditation-card"
                  aria-label="Verify IATO Accreditation"
                >
                  <span className="footer-accreditation-badge">
                    <RoyalImage
                      src={BRAND_IDENTITY.iatoBadgeUrl}
                      alt="IATO Active Member"
                      style={{ height: '30px', width: 'auto' }}
                      lazy
                    />
                  </span>
                  <span className="footer-accreditation-copy">
                    <strong>IATO Member</strong>
                    <span>Verified Active</span>
                  </span>
                </a>

                <a
                  href={BRAND_IDENTITY.googleReviewsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-accreditation-card"
                  aria-label="Praxis Holidays 4.9 Google Rating"
                >
                  <span className="footer-accreditation-badge">
                    <RoyalImage
                      src={BRAND_IDENTITY.googleRatingBadgeUrl}
                      alt="4.9 Google Customer Rating"
                      style={{ height: '30px', width: 'auto' }}
                      lazy
                    />
                  </span>
                  <span className="footer-accreditation-copy">
                    <strong>4.9★ Google</strong>
                    <span>Verified Reviews</span>
                  </span>
                </a>
              </div>
            </div>

            {/* Top Destination */}
            <div>
              <h2 className="footer-heading">Top Destination</h2>
              <ul className="footer-links">
                {FOOTER_TOP_DESTINATIONS.map((dest) => (
                  <li key={dest.label}>
                    <a
                      href={dest.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => {
                        if (e.metaKey || e.ctrlKey) return;
                        onSelectCountry(dest.country);
                      }}
                    >
                      <span>{dest.label}</span>
                      <ArrowUpRight size={13} className="footer-link-arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links */}
            <div>
              <h2 className="footer-heading">Useful Links</h2>
              <ul className="footer-links">
                {FOOTER_USEFUL_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight size={13} className="footer-link-arrow" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Reach Us */}
            <div>
              <h2 className="footer-heading">Reach Us</h2>
              <div className="footer-reach-stack">
                <div className="footer-contact-links">
                  <a href={BRAND_IDENTITY.phonePrimaryHref} className="footer-contact-pill">
                    <Phone size={14} />
                    <span>{BRAND_IDENTITY.phonePrimary}</span>
                  </a>
                  <a href={BRAND_IDENTITY.phoneSecondaryHref} className="footer-contact-pill">
                    <Phone size={14} />
                    <span>{BRAND_IDENTITY.phoneSecondary}</span>
                  </a>
                  <a href={BRAND_IDENTITY.emailHref} className="footer-contact-pill">
                    <Mail size={14} />
                    <span>{BRAND_IDENTITY.email}</span>
                  </a>
                </div>

                <div className="footer-office-card">
                  <strong className="footer-office-title">
                    {BRAND_IDENTITY.headOfficeTitle}
                  </strong>
                  <a
                    href={BRAND_IDENTITY.headOfficeMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-office-address footer-office-address--link"
                  >
                    <MapPin size={14} style={{ flexShrink: 0, marginTop: '0.2rem', color: 'var(--gold)' }} />
                    <span>{BRAND_IDENTITY.headOfficeAddress}</span>
                  </a>
                </div>

                <div className="footer-office-card">
                  <strong className="footer-office-title">
                    {BRAND_IDENTITY.branchOfficeTitle}
                  </strong>
                  <p className="footer-office-address">
                    {BRAND_IDENTITY.branchOfficeAddress}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle Editorial Brand Watermark */}
          <div className="footer-watermark" aria-hidden="true">
            PRAXIS HOLIDAYS
          </div>

          <div className="footer-bottom">
            <p>{BRAND_IDENTITY.copyright}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '1rem' }}>
              <a href="#top" className="footer-back-top">
                <ArrowUp size={14} />
                Back to Top
              </a>

              <div className="footer-socials">
                {BRAND_IDENTITY.socials.map((soc) => (
                  <a
                    key={soc.name}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-pill"
                    aria-label={soc.label}
                    title={soc.name}
                  >
                    <SocialIcon name={soc.name} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Authentic Praxis Floating Quick Contact & WhatsApp Concierge */}
      <button
        type="button"
        className={`floating-get-in-touch ${
          showFloatingTab ? 'floating-get-in-touch--visible' : ''
        }`}
        onClick={onOpenQuickContact}
      >
        Get in Touch
      </button>

      <a
        href={BRAND_IDENTITY.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-whatsapp"
        aria-label="Chat with Praxis Holidays on WhatsApp"
        title="WhatsApp Concierge"
      >
        <MessageCircle size={25} />
      </a>
    </>
  );
};
