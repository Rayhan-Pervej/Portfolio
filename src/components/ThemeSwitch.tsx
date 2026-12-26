'use client';

const sun =
  'M10 6.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7zM10 1.5v2M10 16.5v2M1.5 10h2M16.5 10h2M4 4l1.4 1.4M14.6 14.6L16 16M4 16l1.4-1.4M14.6 5.4L16 4';
const moon = 'M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7z';

/**
 * It opens dark. The icon shows what a click gives: a sun in the dark, a moon in the light. The page's own theme decides
 * which icon shows, so it is right from the first paint.
 */
export default function ThemeSwitch() {
  const change = () => {
    const page = document.documentElement;
    const theme = page.dataset.theme === 'dark' ? 'light' : 'dark';
    page.dataset.theme = theme;
    /** A browser that blocks storage still switches. It just isn't remembered. */
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  };

  return (
    <button
      type="button"
      aria-label="Switch between light and dark"
      title="Switch between light and dark"
      onClick={change}
      className="-mr-3 grid size-11 shrink-0 place-items-center text-quiet transition-colors hover:text-ink"
    >
      <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" aria-hidden="true">
        <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={sun} className="hidden [[data-theme=dark]_&]:block" />
          <path d={moon} className="[[data-theme=dark]_&]:hidden" />
        </g>
      </svg>
    </button>
  );
}
