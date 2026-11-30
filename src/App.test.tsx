import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

function mockReducedMotion(enabled: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: query === '(prefers-reduced-motion: reduce)' ? enabled : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
}

/** Flush all pending fake timers + rAF + microtasks in one shot */
async function flush() {
  await act(async () => {
    vi.runAllTimers();
  });
}

describe('LAST PRINCIPLE Website & Cinematic Intro', () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    mockReducedMotion(false);
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('plays Scene 1 -> Scene 2 (Reya, Roshan) -> Scene 3 -> Main site on first visit', async () => {
    render(<App />);

    const dialog = screen.getByRole('dialog', { name: /Last Principle team introduction/i });
    expect(dialog).toBeInTheDocument();
    expect(within(dialog).getByText('LAST PRINCIPLE')).toBeInTheDocument();
    expect(within(dialog).getByText('TWO MINDS. ONE SIGNAL.')).toBeInTheDocument();

    // Main content is inert while intro plays
    expect(document.querySelector('main')).toHaveAttribute('inert');

    // Advance to Scene 2A: Reya Hariharan (toReya = 2700ms)
    await act(async () => { vi.advanceTimersByTime(2800); });
    expect(within(dialog).getByText('REYA HARIHARAN')).toBeInTheDocument();
    const reyaIntroImg = within(dialog).getByAltText(/Portrait of Reya Hariharan/i);
    expect(reyaIntroImg).toHaveAttribute('src', '/images/reya-hariharan.jpg');

    // Advance to Scene 2B: Roshan S U (toRoshan = 4650ms)
    await act(async () => { vi.advanceTimersByTime(2000); });
    expect(within(dialog).getByText('ROSHAN S U')).toBeInTheDocument();
    const roshanIntroImg = within(dialog).getByAltText(/Portrait of Roshan S U/i);
    expect(roshanIntroImg).toHaveAttribute('src', '/images/roshan-su.jpg');

    // Advance to Scene 3: Both portraits + tagline (toTeam = 6550ms)
    await act(async () => { vi.advanceTimersByTime(2000); });
    expect(within(dialog).getByText('TWO VOICES. ONE CLEAR DIRECTION.')).toBeInTheDocument();
    expect(within(dialog).getByAltText(/Portrait of Reya Hariharan/i)).toBeInTheDocument();
    expect(within(dialog).getByAltText(/Portrait of Roshan S U/i)).toBeInTheDocument();

    // Advance past intro completion (toExit = 9100ms + 420ms close delay + rAF)
    await act(async () => { vi.advanceTimersByTime(3200); });
    // Run any remaining timers (closing delay + requestAnimationFrame)
    await flush();

    expect(screen.queryByRole('dialog', { name: /Last Principle team introduction/i })).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem('lp_intro_played')).toBe('true');
    expect(document.querySelector('main')).not.toHaveAttribute('inert');
  });

  it('allows skipping intro via button and Escape key, and replaying from the main page', async () => {
    render(<App />);

    const skipBtn = screen.getByRole('button', { name: /Skip intro/i });
    fireEvent.click(skipBtn);

    // Flush closing delay (420ms) + requestAnimationFrame
    await flush();

    expect(screen.queryByRole('dialog', { name: /Last Principle team introduction/i })).not.toBeInTheDocument();
    expect(window.sessionStorage.getItem('lp_intro_played')).toBe('true');

    // Replay intro from hero/nav control
    const replayBtns = screen.getAllByRole('button', { name: /Replay intro/i });
    fireEvent.click(replayBtns[0]);
    expect(screen.getByRole('dialog', { name: /Last Principle team introduction/i })).toBeInTheDocument();

    // Skip via Escape key
    fireEvent.keyDown(window, { key: 'Escape' });
    await flush();

    expect(screen.queryByRole('dialog', { name: /Last Principle team introduction/i })).not.toBeInTheDocument();
  });

  it('remembers session playback on revisit and shows clean static intro in reduced-motion mode', async () => {
    window.sessionStorage.setItem('lp_intro_played', 'true');
    mockReducedMotion(true);

    render(<App />);
    // Skipped automatically because session already played
    expect(screen.queryByRole('dialog', { name: /Last Principle team introduction/i })).not.toBeInTheDocument();

    // Replaying in reduced-motion mode displays the static team composition + Enter button
    const replayBtns = screen.getAllByRole('button', { name: /Replay intro/i });
    fireEvent.click(replayBtns[0]);

    const dialog = screen.getByRole('dialog', { name: /Last Principle team introduction/i });
    expect(within(dialog).getByText('TWO VOICES. ONE CLEAR DIRECTION.')).toBeInTheDocument();
    expect(within(dialog).getByAltText(/Portrait of Reya Hariharan/i)).toBeInTheDocument();
    expect(within(dialog).getByAltText(/Portrait of Roshan S U/i)).toBeInTheDocument();

    const enterBtn = within(dialog).getByRole('button', { name: /Enter website/i });
    fireEvent.click(enterBtn);
    // reduced motion path: onComplete() called synchronously (no closing delay)
    await act(async () => { vi.runAllTimers(); });

    expect(screen.queryByRole('dialog', { name: /Last Principle team introduction/i })).not.toBeInTheDocument();
  });

  it('renders all 8 required sections, matched team portraits, image fallback, and editable placeholders', async () => {
    window.sessionStorage.setItem('lp_intro_played', 'true');
    render(<App />);

    // Single main landmark & single H1
    const mains = document.querySelectorAll('main');
    expect(mains).toHaveLength(1);
    const h1s = screen.getAllByRole('heading', { level: 1 });
    expect(h1s).toHaveLength(1);
    expect(h1s[0]).toHaveTextContent('LAST PRINCIPLE');

    // Primary navigation links
    const primaryNav = screen.getByRole('navigation', { name: 'Primary' });
    for (const label of ['Home', 'About', 'Team', 'Project', 'Contact']) {
      expect(within(primaryNav).getByRole('link', { name: label })).toBeInTheDocument();
    }

    // Hero CTAs
    expect(screen.getByRole('link', { name: /Explore our project/i })).toHaveAttribute('href', '#project');
    expect(screen.getByRole('link', { name: /Meet the team/i })).toHaveAttribute('href', '#team');

    // Correct portraits paired to names
    const reyaImg = screen.getByAltText('Portrait of Reya Hariharan, member of Last Principle');
    const roshanImg = screen.getByAltText('Portrait of Roshan S U, member of Last Principle');
    expect(reyaImg).toHaveAttribute('src', '/images/reya-hariharan.jpg');
    expect(roshanImg).toHaveAttribute('src', '/images/roshan-su.jpg');

    // Missing image fallback behavior
    fireEvent.error(reyaImg);
    expect(screen.getByText('RH')).toBeInTheDocument();

    // Project placeholders & Principles
    expect(screen.getByText('[ Project Name Placeholder ]')).toBeInTheDocument();
    expect(screen.getByText('Start with a real need.')).toBeInTheDocument();
    expect(screen.getByText('Make voice the natural way in.')).toBeInTheDocument();
    expect(screen.getByText('Keep the experience clear and accessible.')).toBeInTheDocument();

    // Footer context & Back to top
    const footer = document.querySelector('footer')!;
    expect(within(footer).getByText(/Scaler × Wispr Hackathon/i)).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: /Back to top/i })).toHaveAttribute('href', '#home');
  });
});
