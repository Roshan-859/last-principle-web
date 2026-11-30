import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CinematicIntro } from './components/CinematicIntro';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrinciplesSection } from './components/PrinciplesSection';
import { ProjectSection } from './components/ProjectSection';
import { TeamSection } from './components/TeamSection';

const INTRO_SESSION_KEY = 'lp_intro_played';

function readIntroAlreadyPlayed(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === 'true';
  } catch {
    return false;
  }
}

function markIntroPlayed(): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(INTRO_SESSION_KEY, 'true');
  } catch {
    // Ignore storage errors in restricted browsing modes
  }
}

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  const replayBtnRef = useRef<HTMLButtonElement>(null);
  const wasReplayedRef = useRef(false);

  const [isReducedMotion, setIsReducedMotion] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [showIntro, setShowIntro] = useState<boolean>(() => !readIntroAlreadyPlayed());
  const [introRunId, setIntroRunId] = useState(0);

  // Sync reduced motion setting live
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setIsReducedMotion(mq.matches);
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  // Scroll-driven reveal IntersectionObserver fallback when native view() timeline is unsupported
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const supportsViewTimeline =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('(animation-timeline: view()) and (animation-range: entry)');

    const noReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: no-preference)').matches;

    if (supportsViewTimeline || !noReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const targets = document.querySelectorAll<HTMLElement>('.reveal-on-scroll');
    targets.forEach((el) => el.classList.add('has-io-reveal'));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' },
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleIntroComplete = useCallback(() => {
    markIntroPlayed();
    setShowIntro(false);

    window.requestAnimationFrame(() => {
      const replayBtn = replayBtnRef.current;
      if (wasReplayedRef.current && replayBtn && replayBtn.offsetParent !== null) {
        replayBtn.focus();
      } else if (wasReplayedRef.current) {
        const heroReplay = document.querySelector<HTMLElement>('.hero-replay-pill');
        if (heroReplay) {
          heroReplay.focus();
        } else {
          mainRef.current?.focus();
        }
      } else {
        mainRef.current?.focus();
      }
      wasReplayedRef.current = false;
    });
  }, []);

  const handleReplayIntro = useCallback(() => {
    wasReplayedRef.current = true;
    setIntroRunId((n) => n + 1);
    setShowIntro(true);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>

      <CinematicIntro
        key={introRunId}
        isOpen={showIntro}
        isReducedMotion={isReducedMotion}
        onComplete={handleIntroComplete}
      />

      <Navbar
        onReplayIntro={handleReplayIntro}
        inert={showIntro}
        replayBtnRef={replayBtnRef}
      />

      <main
        ref={mainRef}
        id="main-content"
        tabIndex={-1}
        inert={showIntro || undefined}
      >
        <HeroSection onReplayIntro={handleReplayIntro} />
        <AboutSection />
        <TeamSection />
        <ProjectSection />
        <PrinciplesSection />
        <ContactSection />
      </main>

      <Footer onReplayIntro={handleReplayIntro} inert={showIntro} />
    </>
  );
}

export default App;
