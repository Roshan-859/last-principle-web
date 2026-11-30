import React, { useCallback, useEffect, useRef, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { canTransitionDisplay } from '../utils/webPlatform';
import { BrandMark } from './BrandMark';
import { MemberPortrait } from './MemberPortrait';

export type IntroScene = 'signal' | 'member-reya' | 'member-roshan' | 'team';

interface CinematicIntroProps {
  isOpen: boolean;
  isReducedMotion: boolean;
  onComplete: () => void;
}

const SCENE_TIMINGS = {
  toReya: 2700,
  toRoshan: 4650,
  toTeam: 6550,
  toExit: 9100,
};

/**
 * Full-screen 3-scene cinematic title sequence introducing LAST PRINCIPLE,
 * Reya Hariharan, and Roshan S U before dissolving cleanly into the hero.
 * Shows a clean static introduction slate when prefers-reduced-motion is enabled.
 */
export const CinematicIntro: React.FC<CinematicIntroProps> = ({
  isOpen,
  isReducedMotion,
  onComplete,
}) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const skipBtnRef = useRef<HTMLButtonElement>(null);
  const enterBtnRef = useRef<HTMLButtonElement>(null);
  const closingRef = useRef(false);

  const [scene, setScene] = useState<IntroScene>(isReducedMotion ? 'team' : 'signal');
  const [isClosing, setIsClosing] = useState(false);

  const finishIntro = useCallback(async () => {
    if (closingRef.current) return;
    closingRef.current = true;

    const el = overlayRef.current;
    if (!el || isReducedMotion) {
      onComplete();
      return;
    }

    if (!canTransitionDisplay()) {
      setIsClosing(true);
    } else {
      setIsClosing(true);
    }

    const animations = typeof el.getAnimations === 'function' ? el.getAnimations() : [];
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((anim) => anim.finished)),
        new Promise((resolve) => window.setTimeout(resolve, 650)),
      ]);
    } else {
      await new Promise((resolve) => window.setTimeout(resolve, 420));
    }

    onComplete();
  }, [isReducedMotion, onComplete]);

  // Reset & focus management whenever intro opens
  useEffect(() => {
    if (!isOpen) {
      closingRef.current = false;
      setIsClosing(false);
      return;
    }

    closingRef.current = false;
    setIsClosing(false);
    setScene(isReducedMotion ? 'team' : 'signal');

    const focusTimer = window.setTimeout(() => {
      if (isReducedMotion) {
        enterBtnRef.current?.focus();
      } else {
        skipBtnRef.current?.focus();
      }
    }, 30);

    return () => window.clearTimeout(focusTimer);
  }, [isOpen, isReducedMotion]);

  // Lock body scroll while full-screen intro is active
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  // Timed cinematic progression (disabled under prefers-reduced-motion)
  useEffect(() => {
    if (!isOpen || isReducedMotion) return;

    const timers = [
      window.setTimeout(() => setScene('member-reya'), SCENE_TIMINGS.toReya),
      window.setTimeout(() => setScene('member-roshan'), SCENE_TIMINGS.toRoshan),
      window.setTimeout(() => setScene('team'), SCENE_TIMINGS.toTeam),
      window.setTimeout(() => {
        void finishIntro();
      }, SCENE_TIMINGS.toExit),
    ];

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [isOpen, isReducedMotion, finishIntro]);

  // Keyboard Escape to skip immediately
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        void finishIntro();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, finishIntro]);

  if (!isOpen) return null;

  const [reya, roshan] = siteContent.members;
  const activeStep =
    scene === 'signal' ? 1 : scene === 'member-reya' || scene === 'member-roshan' ? 2 : 3;

  return (
    <div
      ref={overlayRef}
      className={`intro-overlay ${isReducedMotion ? 'intro-overlay--reduced' : ''} ${
        isClosing ? 'is-closing' : ''
      }`.trim()}
      data-scene={scene}
      data-closing={isClosing ? '' : undefined}
      role="dialog"
      aria-modal="true"
      aria-label="Last Principle team introduction"
    >
      {/* Quiet atmospheric grid & directional luminance */}
      <div className="intro-atmosphere" aria-hidden="true" />

      {/* Top controls bar */}
      <div className="intro-topbar">
        <div className="intro-topbar__meta">
          <span className="intro-topbar__dot" aria-hidden="true" />
          <span>{siteContent.intro.hackathonLabel}</span>
        </div>

        <button
          ref={skipBtnRef}
          type="button"
          className="intro-skip-btn"
          onClick={() => {
            void finishIntro();
          }}
        >
          <span>Skip intro</span>
          <span className="intro-skip-btn__key" aria-hidden="true">
            ESC
          </span>
        </button>
      </div>

      {/* Main cinematic stage */}
      <div className="intro-stage">
        {/* Continuous connecting acoustic filament across scenes */}
        <div className="intro-signal-rail" aria-hidden="true">
          <svg
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="intro-signal-rail__svg"
          >
            <line
              x1="0"
              y1="60"
              x2="1200"
              y2="60"
              stroke="#61758A"
              strokeOpacity="0.28"
              strokeWidth="1"
            />
            <path
              className="intro-wave-path"
              d="M 0 60 L 210 60 C 245 60 262 24 295 24 C 328 24 342 96 375 96 C 408 96 426 18 462 18 C 498 18 520 88 558 88 C 594 88 612 34 646 34 C 680 34 700 84 736 84 C 770 84 790 60 830 60 L 1200 60"
              stroke="#FF765E"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              className="intro-wave-harmonic"
              d="M 0 60 L 260 60 C 300 60 324 38 360 38 C 396 38 416 82 454 82 C 492 82 518 28 556 28 C 594 28 614 92 652 92 C 690 92 718 60 760 60 L 1200 60"
              stroke="#9EDBC5"
              strokeOpacity="0.65"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* SCENE 1: SIGNAL */}
        {scene === 'signal' && !isReducedMotion && (
          <section className="intro-scene intro-scene--signal" aria-label="Scene 1: Signal">
            <div className="intro-lp-emblem" aria-hidden="true">
              <svg viewBox="0 0 120 76" fill="none" className="intro-lp-emblem__svg">
                <path
                  className="lp-draw lp-draw--wave"
                  d="M4 38H20L27 22L34 54L41 38H116"
                  stroke="#9EDBC5"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  className="lp-draw lp-draw--l"
                  d="M28 14V62H56"
                  stroke="#F4F3EE"
                  strokeWidth="4.2"
                  strokeLinecap="square"
                />
                <path
                  className="lp-draw lp-draw--p"
                  d="M66 62V14H83C91.8366 14 99 21.1634 99 30C99 38.8366 91.8366 46 83 46H66"
                  stroke="#FF765E"
                  strokeWidth="4.2"
                  strokeLinecap="square"
                />
              </svg>
            </div>

            <div className="intro-wordmark-mask">
              <h1 className="intro-wordmark">{siteContent.teamName}</h1>
            </div>

            <p className="intro-tagline">{siteContent.intro.scene1Tagline}</p>
          </section>
        )}

        {/* SCENE 2A: REYA HARIHARAN */}
        {scene === 'member-reya' && !isReducedMotion && (
          <section
            key="member-reya"
            className="intro-scene intro-scene--member intro-scene--member-left"
            aria-label="Scene 2: Introducing Reya Hariharan"
          >
            <div className="intro-member-layout">
              <div className="intro-member-portrait-wrap">
                <div className="intro-sweep-mask">
                  <MemberPortrait
                    member={reya}
                    variant="intro-solo"
                    priority="high"
                    eager
                  />
                  <span className="intro-light-sweep" aria-hidden="true" />
                </div>
              </div>

              <div className="intro-member-meta">
                <span className="intro-member-index">{reya.index} / VOICE TEAM</span>
                <div className="intro-name-mask">
                  <h1 className="intro-member-name">{reya.name.toUpperCase()}</h1>
                </div>
                <div className="intro-member-signal-bar" aria-hidden="true">
                  <span className="intro-member-signal-bar__fill" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SCENE 2B: ROSHAN S U */}
        {scene === 'member-roshan' && !isReducedMotion && (
          <section
            key="member-roshan"
            className="intro-scene intro-scene--member intro-scene--member-right"
            aria-label="Scene 2: Introducing Roshan S U"
          >
            <div className="intro-member-layout intro-member-layout--flipped">
              <div className="intro-member-meta">
                <span className="intro-member-index">{roshan.index} / VOICE TEAM</span>
                <div className="intro-name-mask">
                  <h1 className="intro-member-name">{roshan.name.toUpperCase()}</h1>
                </div>
                <div className="intro-member-signal-bar" aria-hidden="true">
                  <span className="intro-member-signal-bar__fill intro-member-signal-bar__fill--mint" />
                </div>
              </div>

              <div className="intro-member-portrait-wrap">
                <div className="intro-sweep-mask">
                  <MemberPortrait member={roshan} variant="intro-solo" eager />
                  <span className="intro-light-sweep" aria-hidden="true" />
                </div>
              </div>
            </div>
          </section>
        )}

        {/* SCENE 3: THE TEAM (Also serves as clean static introduction in reduced motion) */}
        {(scene === 'team' || isReducedMotion) && (
          <section
            key="team-duo"
            className="intro-scene intro-scene--team"
            aria-label="Scene 3: Last Principle team"
          >
            <div className="intro-team-header">
              <BrandMark size={38} tone="dark-surface" />
              <div className="intro-wordmark-mask">
                <h1 className="intro-team-wordmark">{siteContent.teamName}</h1>
              </div>
            </div>

            <div className="intro-team-diptych">
              <figure className="intro-duo-card">
                <MemberPortrait
                  member={reya}
                  variant="intro-duo"
                  priority="high"
                  eager
                />
                <figcaption className="intro-duo-caption">
                  <span className="intro-duo-index">{reya.index}</span>
                  <span className="intro-duo-name">{reya.name.toUpperCase()}</span>
                </figcaption>
              </figure>

              <figure className="intro-duo-card">
                <MemberPortrait member={roshan} variant="intro-duo" eager />
                <figcaption className="intro-duo-caption">
                  <span className="intro-duo-index">{roshan.index}</span>
                  <span className="intro-duo-name">{roshan.name.toUpperCase()}</span>
                </figcaption>
              </figure>
            </div>

            <p className="intro-team-tagline">{siteContent.intro.scene3Tagline}</p>

            {isReducedMotion && (
              <button
                ref={enterBtnRef}
                type="button"
                className="intro-enter-btn"
                onClick={() => {
                  void finishIntro();
                }}
              >
                Enter website
              </button>
            )}
          </section>
        )}
      </div>

      {/* Bottom scene telemetry rail */}
      <div className="intro-bottom-bar" aria-hidden="true">
        <div className="intro-steps">
          <span className={activeStep === 1 ? 'is-active' : activeStep > 1 ? 'is-done' : ''}>
            01 SIGNAL
          </span>
          <span className={activeStep === 2 ? 'is-active' : activeStep > 2 ? 'is-done' : ''}>
            02 MEMBERS
          </span>
          <span className={activeStep === 3 ? 'is-active' : ''}>03 LAST PRINCIPLE</span>
        </div>
        <div className="intro-progress-track">
          <span
            className="intro-progress-fill"
            style={{ width: `${(activeStep / 3) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};
