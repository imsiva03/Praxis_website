import React, { useEffect, useState } from 'react';
import { Check, Mail, MessageCircle, X } from 'lucide-react';
import { BRAND_IDENTITY, PLANNER_OPTIONS } from '../data/brandAndNav';
import { TourPackageItem } from '../data/toursCatalogue';
import { useDialogControl } from '../hooks/useDialogControl';

export type PlannerMode = 'planner' | 'quick';

interface PlannerModalProps {
  isOpen: boolean;
  mode: PlannerMode;
  preselectedTour: TourPackageItem | null;
  onClose: () => void;
}

export const PlannerModal: React.FC<PlannerModalProps> = ({
  isOpen,
  mode,
  preselectedTour,
  onClose,
}) => {
  const dialogRef = useDialogControl(isOpen, onClose);
  const [activeMode, setActiveMode] = useState<PlannerMode>(mode);
  const [continent, setContinent] = useState<string>('Asia Pacific');
  const [duration, setDuration] = useState<string>('6 - 12 Days');
  const [budget, setBudget] = useState<string>('1,50,001 INR - 3,00,000 INR');
  const [when, setWhen] = useState<string>('This Year');
  const [months, setMonths] = useState<string>('October - December');
  const [experience, setExperience] = useState<string>('Luxury Holiday');
  const [pax, setPax] = useState<string>('1 - 2 PAX');
  const [destinations, setDestinations] = useState<string[]>([]);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setActiveMode(mode);
    setSubmitted(false);
    setTouched({});
    if (preselectedTour) {
      setContinent(preselectedTour.continent);
      setDestinations([preselectedTour.primaryCountry]);
      setNotes(`Enquiring about "${preselectedTour.title}" (${preselectedTour.duration}, ${preselectedTour.price}).`);
    }
  }, [mode, preselectedTour, isOpen]);

  const nameInvalid = touched.name && fullName.trim().length < 2;
  const emailInvalid =
    touched.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const phoneInvalid =
    touched.phone && phone.replace(/[^0-9+]/g, '').length < 7;

  const toggleDest = (country: string) => {
    setDestinations((prev) =>
      prev.includes(country)
        ? prev.filter((c) => c !== country)
        : prev.length < 4
        ? [...prev, country]
        : prev
    );
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setTouched({ name: true, email: true, phone: true });
    const okName = fullName.trim().length >= 2;
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const okPhone = phone.replace(/[^0-9+]/g, '').length >= 7;
    if (!okName || !okEmail || !okPhone) return;
    setSubmitted(true);
  };

  const summaryText =
    activeMode === 'planner'
      ? `Journey Brief: ${continent} | ${duration} | ${budget} | ${when} (${months}) | ${experience} | ${pax} | Destinations: ${
          destinations.join(', ') || 'Open to Advice'
        } | Client: ${fullName} (${phone}, ${email}) ${notes}`
      : `Quick Enquiry: Client ${fullName} (${phone}, ${email}) — Destinations: ${
          destinations.join(', ') || 'Bespoke Advice'
        } — ${notes}`;

  const whatsappDirectUrl = `https://api.whatsapp.com/send?phone=914443516600&text=${encodeURIComponent(
    summaryText
  )}`;
  const mailtoDirectUrl = `mailto:${BRAND_IDENTITY.email}?subject=${encodeURIComponent(
    `Praxis Holidays Enquiry — ${fullName || 'New Journey'}`
  )}&body=${encodeURIComponent(summaryText)}`;

  return (
    <dialog
      ref={dialogRef}
      className="royal-dialog royal-dialog--wide"
      aria-modal="true"
      aria-label="Plan Your Journey With Praxis Holidays"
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
              Praxis Holidays Concierge
            </span>
            <h1
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.25rem, 1rem + 0.8vw, 1.6rem)',
                fontWeight: 500,
                marginTop: '0.2rem',
              }}
            >
              {activeMode === 'planner'
                ? 'Tailor Your Bespoke Holiday Itinerary'
                : 'Get in Touch — Travel Simplified'}
            </h1>
          </div>

          <button
            type="button"
            className="dialog-close-btn"
            aria-label="Close planner dialog"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="dialog-body">
          <div className="tab-group" style={{ marginBottom: '1.5rem' }}>
            <button
              type="button"
              className={`filter-tab-btn ${
                activeMode === 'planner' ? 'filter-tab-btn--active' : ''
              }`}
              onClick={() => setActiveMode('planner')}
            >
              Journey Planner (Praxis Enquire Steps)
            </button>
            <button
              type="button"
              className={`filter-tab-btn ${
                activeMode === 'quick' ? 'filter-tab-btn--active' : ''
              }`}
              onClick={() => setActiveMode('quick')}
            >
              Quick Enquiry (Get in Touch)
            </button>
          </div>

          {submitted ? (
            <div
              role="status"
              style={{
                padding: '2rem',
                borderRadius: 'var(--radius-xl)',
                background: 'var(--beige)',
                border: '1px solid var(--gold)',
              }}
            >
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.45rem',
                  padding: '0.35rem 0.85rem',
                  borderRadius: 'var(--radius-pill)',
                  background: 'var(--navy)',
                  color: 'var(--gold-soft)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  marginBottom: '1rem',
                }}
              >
                <Check size={15} />
                Itinerary Brief Prepared
              </span>

              <h2
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.55rem',
                  color: 'var(--navy)',
                  marginBottom: '0.65rem',
                }}
              >
                Thank you, {fullName}. Your brief is ready for our Chennai &amp; Haridwar specialists.
              </h2>

              <p style={{ color: 'var(--charcoal-muted)', marginBottom: '1.35rem' }}>
                Dispatch your tailored holiday request directly via official Praxis Holidays
                WhatsApp Concierge or Email, or call {BRAND_IDENTITY.phonePrimary} /{' '}
                {BRAND_IDENTITY.phoneSecondary}.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--navy"
                >
                  <MessageCircle size={16} />
                  Send Brief via WhatsApp
                </a>
                <a href={mailtoDirectUrl} className="btn btn--outline-dark">
                  <Mail size={16} />
                  Send via Email ({BRAND_IDENTITY.email})
                </a>
                <button
                  type="button"
                  className="btn btn--outline-dark"
                  onClick={() => setSubmitted(false)}
                >
                  Edit Preferences
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate style={{ display: 'grid', gap: '1.35rem' }}>
              {activeMode === 'planner' && (
                <>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                      gap: '1rem',
                    }}
                  >
                    <div>
                      <label htmlFor="p-continent" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Which Continent?
                      </label>
                      <select
                        id="p-continent"
                        className="royal-select"
                        value={continent}
                        onChange={(e) => setContinent(e.target.value)}
                      >
                        {PLANNER_OPTIONS.continents.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="p-duration" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Preferred Duration
                      </label>
                      <select
                        id="p-duration"
                        className="royal-select"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                      >
                        {PLANNER_OPTIONS.durations.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="p-budget" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Approximate Budget
                      </label>
                      <select
                        id="p-budget"
                        className="royal-select"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                      >
                        {PLANNER_OPTIONS.budgets.map((b) => (
                          <option key={b} value={b}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="p-when" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                        When Do You Plan to Travel?
                      </label>
                      <select
                        id="p-when"
                        className="royal-select"
                        value={when}
                        onChange={(e) => setWhen(e.target.value)}
                      >
                        {PLANNER_OPTIONS.when.map((w) => (
                          <option key={w} value={w}>
                            {w}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="p-months" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Preferred Window
                      </label>
                      <select
                        id="p-months"
                        className="royal-select"
                        value={months}
                        onChange={(e) => setMonths(e.target.value)}
                      >
                        {PLANNER_OPTIONS.months.map((m) => (
                          <option key={m} value={m}>
                            {m}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="p-exp" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Experience Style
                      </label>
                      <select
                        id="p-exp"
                        className="royal-select"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                      >
                        {PLANNER_OPTIONS.experiences.map((ex) => (
                          <option key={ex} value={ex}>
                            {ex}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="p-pax" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                        Group Size (PAX)
                      </label>
                      <select
                        id="p-pax"
                        className="royal-select"
                        value={pax}
                        onChange={(e) => setPax(e.target.value)}
                      >
                        {PLANNER_OPTIONS.pax.map((px) => (
                          <option key={px} value={px}>
                            {px}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>
                      Select Up to 4 Preferred Destinations ({destinations.length}/4)
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '0.4rem',
                        maxHeight: '140px',
                        overflowY: 'auto',
                        padding: '0.75rem',
                        background: 'var(--beige)',
                        borderRadius: 'var(--radius-md)',
                      }}
                    >
                      {PLANNER_OPTIONS.destinationsList.map((dest) => {
                        const chosen = destinations.includes(dest);
                        return (
                          <button
                            key={dest}
                            type="button"
                            className={`country-chip ${chosen ? 'country-chip--active' : ''}`}
                            style={{ minHeight: '32px', fontSize: '0.78rem' }}
                            onClick={() => toggleDest(dest)}
                          >
                            {dest}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '1rem',
                }}
              >
                <div>
                  <label htmlFor="c-name" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Full Name *
                  </label>
                  <input
                    id="c-name"
                    type="text"
                    required
                    className={`royal-input ${nameInvalid ? 'user-invalid-fallback' : ''}`}
                    aria-invalid={nameInvalid ? 'true' : 'false'}
                    aria-describedby={nameInvalid ? 'c-name-err' : undefined}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                    placeholder="e.g. Rajeshwary Raghavan"
                  />
                  {nameInvalid && (
                    <span id="c-name-err" className="field-error-text" data-error>
                      Please enter your full name (at least 2 characters).
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="c-email" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Email Address *
                  </label>
                  <input
                    id="c-email"
                    type="email"
                    required
                    className={`royal-input ${emailInvalid ? 'user-invalid-fallback' : ''}`}
                    aria-invalid={emailInvalid ? 'true' : 'false'}
                    aria-describedby={emailInvalid ? 'c-email-err' : undefined}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                    placeholder="name@example.com"
                  />
                  {emailInvalid && (
                    <span id="c-email-err" className="field-error-text" data-error>
                      Please provide a valid email address.
                    </span>
                  )}
                </div>

                <div>
                  <label htmlFor="c-phone" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="c-phone"
                    type="tel"
                    required
                    className={`royal-input ${phoneInvalid ? 'user-invalid-fallback' : ''}`}
                    aria-invalid={phoneInvalid ? 'true' : 'false'}
                    aria-describedby={phoneInvalid ? 'c-phone-err' : undefined}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onBlur={() => setTouched((p) => ({ ...p, phone: true }))}
                    placeholder="+91 98400 00000"
                  />
                  {phoneInvalid && (
                    <span id="c-phone-err" className="field-error-text" data-error>
                      Please enter a reachable phone number.
                    </span>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="c-notes" style={{ display: 'block', fontWeight: 600, marginBottom: '0.35rem' }}>
                  Holiday Preferences &amp; Special Notes
                </label>
                <textarea
                  id="c-notes"
                  rows={3}
                  className="royal-textarea"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share celebration dates, preferred hotels, dietary notes, or custom cities..."
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', alignItems: 'center' }}>
                <button type="submit" className="btn btn--navy">
                  Prepare Tailored Enquiry
                </button>
                <span style={{ fontSize: '0.8125rem', color: 'var(--charcoal-muted)' }}>
                  Direct Desk: {BRAND_IDENTITY.phonePrimary} • {BRAND_IDENTITY.email}
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </dialog>
  );
};
