import React, { useEffect, useRef, useState } from 'react';

interface VoiceSignalFieldProps {
  className?: string;
}

/**
 * Bespoke dual-harmonic voice waveform field for the main hero.
 * Honors prefers-reduced-motion, pauses automatically when off-screen,
 * and provides a WCAG 2.2.2 Pause/Play control.
 */
export const VoiceSignalField: React.FC<VoiceSignalFieldProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [userPaused, setUserPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setPrefersReducedMotion(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause non-essential animation when off-screen (contentvisibilityautostatechange + IO fallback)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const handleVisibilityState = (event: Event) => {
      const skipped = (event as Event & { skipped?: boolean }).skipped;
      if (typeof skipped === 'boolean') {
        setIsVisible(!skipped);
      }
    };

    el.addEventListener('contentvisibilityautostatechange', handleVisibilityState);

    let observer: IntersectionObserver | undefined;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          const latest = entries[entries.length - 1];
          if (latest) setIsVisible(latest.isIntersecting);
        },
        { rootMargin: '120px' },
      );
      observer.observe(el);
    }

    return () => {
      el.removeEventListener('contentvisibilityautostatechange', handleVisibilityState);
      observer?.disconnect();
    };
  }, []);

  const isAnimating = !prefersReducedMotion && !userPaused && isVisible;

  return (
    <div
      ref={containerRef}
      className={`signal-field ${isAnimating ? 'is-animating' : 'is-paused'} ${className}`.trim()}
    >
      <div className="signal-field__header">
        <span className="signal-field__tag">
          <span className="signal-dot" aria-hidden="true" />
          DUAL CHANNEL HARMONIC
        </span>
        {!prefersReducedMotion && (
          <button
            type="button"
            className="signal-toggle-btn"
            onClick={() => setUserPaused((p) => !p)}
          >
            {userPaused ? 'Play signal' : 'Pause signal'}
          </button>
        )}
      </div>

      <div className="signal-field__canvas" aria-hidden="true">
        <svg
          viewBox="0 0 560 280"
          fill="none"
          className="signal-svg"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Architectural calibration axis & ticks */}
          <line x1="20" y1="140" x2="540" y2="140" stroke="#61758A" strokeOpacity="0.45" strokeWidth="1" />
          <line x1="20" y1="70" x2="540" y2="70" stroke="#61758A" strokeOpacity="0.2" strokeDasharray="3 6" />
          <line x1="20" y1="210" x2="540" y2="210" stroke="#61758A" strokeOpacity="0.2" strokeDasharray="3 6" />

          {/* Vertical tick markers */}
          {[70, 140, 210, 280, 350, 420, 490].map((x) => (
            <line
              key={x}
              x1={x}
              y1="133"
              x2={x}
              y2="147"
              stroke="#61758A"
              strokeOpacity="0.5"
              strokeWidth="1"
            />
          ))}

          {/* Envelope carrier wave (Soft Mist subtle trace) */}
          <path
            className="signal-path signal-path--carrier"
            d="M 20 140 C 75 140, 95 92, 145 92 C 195 92, 210 188, 265 188 C 320 188, 340 86, 395 86 C 450 86, 475 140, 540 140"
            stroke="#F4F3EE"
            strokeOpacity="0.24"
            strokeWidth="1.25"
          />

          {/* Secondary vocal harmonic (Fresh Mint) */}
          <path
            className="signal-path signal-path--mint"
            d="M 20 140 C 58 140, 74 106, 112 106 C 150 106, 172 174, 214 174 C 256 174, 274 78, 318 78 C 362 78, 384 196, 428 196 C 472 196, 495 140, 540 140"
            stroke="#9EDBC5"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Primary voice wave (Signal Coral) */}
          <path
            className="signal-path signal-path--coral"
            d="M 20 140 C 55 140, 72 64, 115 64 C 158 64, 176 218, 224 218 C 272 218, 290 54, 338 54 C 386 54, 408 206, 456 206 C 495 206, 510 140, 540 140"
            stroke="#FF765E"
            strokeWidth="2.5"
            strokeLinecap="round"
          />

          {/* Phase convergence nodes */}
          <circle cx="115" cy="64" r="3.5" fill="#FF765E" />
          <circle cx="318" cy="78" r="3" fill="#9EDBC5" />
          <circle cx="338" cy="54" r="3.5" fill="#FF765E" />
          <circle cx="280" cy="140" r="4" fill="#F4F3EE" fillOpacity="0.9" />
        </svg>
      </div>

      <div className="signal-field__footer">
        <span>VOICE CH.01 — REYA</span>
        <span>VOICE CH.02 — ROSHAN</span>
      </div>
    </div>
  );
};
