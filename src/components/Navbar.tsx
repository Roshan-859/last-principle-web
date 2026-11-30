import React, { useEffect, useRef, useState } from 'react';
import { siteContent } from '../data/siteContent';
import { ensurePopoverPolyfill } from '../utils/webPlatform';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  onReplayIntro: () => void;
  inert?: boolean;
  replayBtnRef?: React.RefObject<HTMLButtonElement | null>;
}

/**
 * Single-tree responsive site navigation following modern-web-guidance
 * `navbar` and `scrollspy` patterns:
 * - ResizeObserver measures natural inline fit (`scrollWidth <= clientWidth`)
 * - Collapses to native `popover="auto"` menu anchored to Menu trigger when narrow
 * - Uses `scroll-target-group: auto` + `:target-current` with IntersectionObserver fallback
 */
export const Navbar: React.FC<NavbarProps> = ({
  onReplayIntro,
  inert = false,
  replayBtnRef,
}) => {
  const headerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const [isWide, setIsWide] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const isWideRef = useRef(false);
  const lastMeasuredWidthRef = useRef(0);

  // Conditionally load popover polyfill only on browsers lacking native popover
  useEffect(() => {
    void ensurePopoverPolyfill();
  }, []);

  // Measure whether inline header links fit without overflow
  useEffect(() => {
    const header = headerRef.current;
    const inner = innerRef.current;
    const menu = menuRef.current;
    if (!header || !inner || !menu) return;

    const syncMenuPopoverAttr = (wide: boolean) => {
      const wasOpen =
        menu.matches?.(':popover-open') || menu.classList.contains(':popover-open');
      if (wide) {
        menu.removeAttribute('popover');
      } else {
        menu.setAttribute('popover', 'auto');
        if (wasOpen && typeof (menu as HTMLElement & { showPopover?: () => void }).showPopover === 'function') {
          try {
            (menu as HTMLElement & { showPopover: () => void }).showPopover();
          } catch {
            // Ignore if popover API is still initializing
          }
        }
      }
    };

    const measure = () => {
      const currentWidth = header.clientWidth;
      if (!isWideRef.current && currentWidth <= lastMeasuredWidthRef.current && lastMeasuredWidthRef.current > 0) {
        return;
      }
      lastMeasuredWidthRef.current = currentWidth;

      header.classList.add('is-measuring', 'is-wide');
      menu.removeAttribute('popover');

      const fits = inner.scrollWidth <= inner.clientWidth + 1;
      isWideRef.current = fits;
      setIsWide(fits);

      if (!fits) {
        header.classList.remove('is-wide');
      }
      syncMenuPopoverAttr(fits);

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    };

    measure();

    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }

    const ro = new ResizeObserver(() => measure());
    ro.observe(header);
    ro.observe(menu);

    return () => {
      ro.disconnect();
    };
  }, []);

  // Subtle elevated header state on scroll
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scrollspy: native scroll-target-group + scrollend when supported, IO fallback otherwise
  useEffect(() => {
    const supportsScrollTargetGroup =
      typeof CSS !== 'undefined' &&
      typeof CSS.supports === 'function' &&
      CSS.supports('scroll-target-group: auto');

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = menuRef.current?.querySelector('a:target-current');
        if (currentLink) {
          const href = currentLink.getAttribute('href') ?? '';
          if (href.startsWith('#')) {
            setActiveId(href.slice(1));
          }
        }
      };

      syncAriaCurrent();
      document.addEventListener('scrollend', syncAriaCurrent);
      return () => document.removeEventListener('scrollend', syncAriaCurrent);
    }

    if (typeof IntersectionObserver === 'undefined') return;

    const sectionIds = siteContent.navigation.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id) setActiveId(id);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    const menu = menuRef.current as (HTMLUListElement & { hidePopover?: () => void }) | null;
    if (!isWide && menu && typeof menu.hidePopover === 'function') {
      try {
        menu.hidePopover();
      } catch {
        // Already closed
      }
    }
  };

  return (
    <header
      ref={headerRef}
      className={`site-header ${isWide ? 'is-wide' : ''} ${isScrolled ? 'is-scrolled' : ''}`.trim()}
      inert={inert || undefined}
    >
      <div ref={innerRef} className="header-inner">
        <a className="site-brand" href="#home" aria-label="Last Principle — back to top">
          <BrandMark size={28} tone="dark-surface" />
          <span className="site-brand__wordmark">{siteContent.teamName}</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            ref={menuBtnRef}
            className="menu-button"
            type="button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <svg
              width="18"
              height="14"
              viewBox="0 0 18 14"
              fill="none"
              aria-hidden="true"
              className="menu-button__icon"
            >
              <line x1="0" y1="2" x2="18" y2="2" stroke="currentColor" strokeWidth="1.75" />
              <line x1="0" y1="7" x2="18" y2="7" stroke="currentColor" strokeWidth="1.75" />
              <line x1="0" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="1.75" />
            </svg>
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
            popover="auto"
          >
            {siteContent.navigation.map((item) => {
              const isCurrent = activeId === item.id;
              const supportsTargetGroup =
                typeof CSS !== 'undefined' &&
                typeof CSS.supports === 'function' &&
                CSS.supports('scroll-target-group: auto');
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={!supportsTargetGroup && isCurrent ? 'target-current' : undefined}
                    aria-current={isCurrent ? 'true' : undefined}
                    onClick={handleLinkClick}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
            <li className="site-menu__action-item">
              <button
                ref={replayBtnRef}
                type="button"
                className="replay-nav-btn"
                onClick={() => {
                  handleLinkClick();
                  onReplayIntro();
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8a5 5 0 1 0 1.46-3.54L3 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M3 2.5V6H6.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>Replay intro</span>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};
