import React, { useCallback, useEffect, useRef, useState } from 'react';

const FLIGHT_DURATION_MS = 1350;

const INTERACTIVE_SELECTOR =
  'a[href], button, [role="button"], [role="tab"]';

type FlightMode = 'intro' | 'click';

type FlightLaunchDetail = {
  
  angleDeg: number;
  mode: FlightMode;
};

const FLIGHT_EVENT_NAME = 'praxis:airplane-flight';

/**
 * Computes diagonal flight pitch matching viewport geometry and dispatches
 * the full-screen white-veil + big luxury jet reveal transition.
 */
export function triggerAirplaneFlight(mode: FlightMode = 'click') {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rawAngle =
    (-Math.atan2(window.innerHeight, window.innerWidth) * 180) / Math.PI;
  const clampedAngle = Math.max(-56, Math.min(-26, Math.round(rawAngle * 10) / 10));

  window.dispatchEvent(
    new CustomEvent<FlightLaunchDetail>(FLIGHT_EVENT_NAME, {
      detail: { angleDeg: clampedAngle, mode },
    })
  );
}

/**
 * Global non-blocking white-curtain + large luxury airplane transition.
 * Appears on initial load and on every interactive button/link click:
 * clean white screen -> large aircraft flies diagonally bottom-left to top-right
 * -> smoothly reveals destination content underneath.
 */
export const AirplaneTransition: React.FC = () => {
  const [flightState, setFlightState] = useState<{
    id: number;
    angleDeg: number;
    mode: FlightMode;
  } | null>(() => {
    if (
      typeof window !== 'undefined' &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const rawAngle =
        (-Math.atan2(window.innerHeight, window.innerWidth) * 180) / Math.PI;
      return {
        id: 1,
        angleDeg: Math.max(-56, Math.min(-26, Math.round(rawAngle * 10) / 10)),
        mode: 'intro',
      };
    }
    return null;
  });

  const layerRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const isFlyingRef = useRef(Boolean(flightState));

  const promotePopover = useCallback(() => {
    window.requestAnimationFrame(() => {
      const layerEl = layerRef.current as
        | (HTMLDivElement & { showPopover?: () => void; hidePopover?: () => void })
        | null;
      if (!layerEl || typeof layerEl.showPopover !== 'function') return;
      try {
        layerEl.hidePopover?.();
      } catch {
        // Ignore if not currently open
      }
      try {
        layerEl.showPopover();
      } catch {
        // Fixed high z-index handles display cleanly
      }
    });
  }, []);

  const scheduleCleanup = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      isFlyingRef.current = false;
      setFlightState(null);
      timerRef.current = null;
      const layerEl = layerRef.current as
        | (HTMLDivElement & { hidePopover?: () => void })
        | null;
      try {
        layerEl?.hidePopover?.();
      } catch {
        // Ignore if already closed
      }
    }, FLIGHT_DURATION_MS + 40);
  }, []);

  const startFlight = useCallback(
    (angleDeg: number, mode: FlightMode) => {
      if (isFlyingRef.current) return;

      isFlyingRef.current = true;
      setFlightState({ id: Date.now(), angleDeg, mode });
      promotePopover();
      scheduleCleanup();
    },
    [promotePopover, scheduleCleanup]
  );

  // Set popover attribute safely for React 18 TypeScript defs & handle intro timer
  useEffect(() => {
    const el = layerRef.current;
    if (el && 'popover' in HTMLElement.prototype) {
      el.setAttribute('popover', 'manual');
    }
    if (isFlyingRef.current) {
      promotePopover();
      scheduleCleanup();
    }
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [promotePopover, scheduleCleanup]);

  useEffect(() => {
    const handleCustomLaunch = (event: Event) => {
      const custom = event as CustomEvent<FlightLaunchDetail>;
      startFlight(custom.detail?.angleDeg ?? -35, custom.detail?.mode ?? 'click');
    };

    const handleGlobalClick = (event: MouseEvent) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const target = event.target as HTMLElement | null;
      if (!target) return;

      const interactiveEl = target.closest(
        INTERACTIVE_SELECTOR
      ) as HTMLElement | null;
      if (!interactiveEl) return;

      if (
        (interactiveEl as HTMLButtonElement).disabled ||
        interactiveEl.getAttribute('aria-disabled') === 'true' ||
        interactiveEl.dataset.noJet === 'true'
      ) {
        return;
      }

      // Trigger only for external new-tab links and navbar navigation elements
      const opensNewTab =
        interactiveEl.tagName === 'A' &&
        interactiveEl.getAttribute('target') === '_blank';

      const isNavbarElement = Boolean(
        interactiveEl.closest(
          '.site-header .brand-pill, .site-header nav, .site-header .megamenu-panel, .site-header .header-actions button:not(.mobile-menu-toggle), .site-header .mobile-drawer__nav, .site-header .mobile-drawer__chip'
        )
      );

      if (!opensNewTab && !isNavbarElement) return;

      triggerAirplaneFlight('click');
    };

    window.addEventListener(FLIGHT_EVENT_NAME, handleCustomLaunch);
    document.addEventListener('click', handleGlobalClick, { capture: true });

    return () => {
      window.removeEventListener(FLIGHT_EVENT_NAME, handleCustomLaunch);
      document.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, [startFlight]);

  return (
    <div
      ref={layerRef}
      className={`airplane-layer ${
        flightState
          ? `airplane-layer--active airplane-layer--${flightState.mode}`
          : ''
      }`}
      aria-hidden="true"
    >
      {flightState && (
        <div key={flightState.id} className="airplane-curtain">
          <div className="airplane-curtain__brand">
            <span className="airplane-curtain__rule" />
            <span>Praxis Holidays • Travel Simplified</span>
            <span className="airplane-curtain__rule" />
          </div>

          <div
            className="flight-jet-craft"
            style={
              {
                '--flight-angle': `${flightState.angleDeg}deg`,
              } as React.CSSProperties
            }
          >
            {/* Rich aerodynamic motion contrail behind wings & fuselage */}
            <span className="flight-trail-main" />
            <span className="flight-trail-wing flight-trail-wing--top" />
            <span className="flight-trail-wing flight-trail-wing--bottom" />

            {/* Large High-Craft Luxury Aircraft SVG (Midnight Navy & Champagne Gold on White) */}
            <svg
              className="flight-jet-svg"
              viewBox="0 0 128 128"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="luxuryBodyGrad"
                  x1="12"
                  y1="56"
                  x2="120"
                  y2="72"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#1E364D" />
                  <stop offset="55%" stopColor="#142536" />
                  <stop offset="100%" stopColor="#0C1824" />
                </linearGradient>
                <linearGradient
                  id="luxuryWingGrad"
                  x1="34"
                  y1="14"
                  x2="78"
                  y2="114"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#D8BE90" />
                  <stop offset="50%" stopColor="#142536" />
                  <stop offset="100%" stopColor="#C6A46A" />
                </linearGradient>
                <linearGradient
                  id="champagneTrim"
                  x1="18"
                  y1="64"
                  x2="114"
                  y2="64"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#B89252" />
                  <stop offset="50%" stopColor="#E6CFA1" />
                  <stop offset="100%" stopColor="#C6A46A" />
                </linearGradient>
              </defs>

              {/* Swept Main Wings */}
              <path
                d="M78 57.5L36.5 11L25.5 15L51.5 58.2L78 57.5Z"
                fill="url(#luxuryBodyGrad)"
              />
              <path
                d="M78 70.5L36.5 117L25.5 113L51.5 69.8L78 70.5Z"
                fill="url(#luxuryBodyGrad)"
              />

              {/* Champagne Gold Wing Leading Edge Highlight */}
              <path
                d="M77.5 57.5L36.5 11L32.8 12.2L72.5 57.6L77.5 57.5Z"
                fill="url(#champagneTrim)"
              />
              <path
                d="M77.5 70.5L36.5 117L32.8 115.8L72.5 70.4L77.5 70.5Z"
                fill="url(#champagneTrim)"
              />

              {/* Wingtip Winglets */}
              <circle cx="30" cy="13" r="2.2" fill="#C6A46A" />
              <circle cx="30" cy="115" r="2.2" fill="#C6A46A" />

              {/* Rear Tail Stabilizers */}
              <path
                d="M28 58.8L9.5 40.5L5.2 43.8L17.2 60.2L28 58.8Z"
                fill="url(#luxuryBodyGrad)"
              />
              <path
                d="M28 69.2L9.5 87.5L5.2 84.2L17.2 67.8L28 69.2Z"
                fill="url(#luxuryBodyGrad)"
              />
              <path
                d="M27.5 58.8L9.5 40.5L7.8 41.8L24.8 59L27.5 58.8Z"
                fill="#C6A46A"
              />
              <path
                d="M27.5 69.2L9.5 87.5L7.8 86.2L24.8 69L27.5 69.2Z"
                fill="#C6A46A"
              />

              {/* Sculpted Center Fuselage */}
              <path
                d="M121 64C121 60.1 96.5 56.6 64 57.4C39 58 18 60.3 10.5 62.2V65.8C18 67.7 39 70 64 70.6C96.5 71.4 121 67.9 121 64Z"
                fill="url(#luxuryBodyGrad)"
              />

              {/* Champagne Gold Airline Livery Center Spine Accent */}
              <path
                d="M114 64C98 62.5 58 62.4 16 63.4V64.6C58 65.6 98 65.5 114 64Z"
                fill="url(#champagneTrim)"
              />

              {/* Cockpit Glass Visor */}
              <path
                d="M105.5 61.5C109.2 62.1 111.6 62.9 112.4 64C111.6 65.1 109.2 65.9 105.5 66.5L102 64L105.5 61.5Z"
                fill="#EAE4D9"
              />

              {/* Twin Under-Wing Jet Engines */}
              <rect
                x="42"
                y="35"
                width="16"
                height="6.2"
                rx="3.1"
                fill="#0C1824"
                stroke="#C6A46A"
                strokeWidth="1.4"
              />
              <rect
                x="42"
                y="86.8"
                width="16"
                height="6.2"
                rx="3.1"
                fill="#0C1824"
                stroke="#C6A46A"
                strokeWidth="1.4"
              />
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};
