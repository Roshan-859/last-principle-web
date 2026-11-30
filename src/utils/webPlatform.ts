/**
 * Modern Web Guidance platform helpers:
 * 1. Conditional Popover API polyfill loader (only when native popover is missing).
 * 2. Discrete `display` transition probe (guards against Firefox 129+ partial parse).
 */

let polyfillLoaded = false;

export async function ensurePopoverPolyfill(): Promise<void> {
  if (typeof window === 'undefined' || typeof HTMLElement === 'undefined') return;
  if (polyfillLoaded) return;
  if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
    polyfillLoaded = true;
    await import('@oddbird/popover-polyfill');
  }
}

let cachedDisplayTransitionSupport: boolean | undefined;

export function canTransitionDisplay(): boolean {
  if (cachedDisplayTransitionSupport !== undefined) {
    return cachedDisplayTransitionSupport;
  }
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false;
  }

  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  cachedDisplayTransitionSupport = getComputedStyle(probe).display === 'block';
  probe.remove();
  return cachedDisplayTransitionSupport;
}
