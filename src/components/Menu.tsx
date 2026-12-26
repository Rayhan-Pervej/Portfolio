'use client';

import { useEffect, useRef, useState } from 'react';
import ThemeSwitch from './ThemeSwitch';
import { person } from '@/data/portfolio';

const sections = [
  { id: 'intro', label: 'Intro' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

/** Every section is listed, and the one being read is marked. On a small screen the list opens from a button that names it. */
export default function Menu() {
  const [current, setCurrent] = useState('intro');
  const [moved, setMoved] = useState(false);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.4;
      const reached = sections.filter(({ id }) => {
        const section = document.getElementById(id);
        return section && section.getBoundingClientRect().top <= line;
      });
      const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.body.scrollHeight - 2;
      setCurrent((atEnd ? sections : reached).at(-1)?.id ?? 'intro');
      setMoved(window.scrollY > 24);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  /** Escape or a tap anywhere else closes the list. */
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false);
    const onTap = (event: PointerEvent) => !bar.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onTap);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onTap);
    };
  }, [open]);

  const here = sections.find(({ id }) => id === current)?.label;

  return (
    <>
      {open && <div aria-hidden="true" className="fixed inset-0 z-10 bg-black/60 backdrop-blur-sm lg:hidden" />}
      <header
        ref={bar}
        className={`sticky top-0 z-20 transition-colors duration-300 ${
          moved || open ? 'bg-[--bar] shadow-[0_1px_0_var(--line)] backdrop-blur-md' : ''
        }`}
      >
        <noscript>
          <style>{'#menu{display:flex!important;position:static!important}'}</style>
        </noscript>
        <div className="page-width flex h-[--menu] items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          <a
            href="#intro"
            className="flex min-h-11 items-center justify-self-start font-mono text-base font-bold tracking-[-0.04em] [word-spacing:-0.14em]"
          >
            {person.name}
          </a>

          <nav
            id="menu"
            aria-label="Main"
            className={`items-center gap-1 text-base max-lg:absolute max-lg:inset-x-4 max-lg:top-full max-lg:mt-2 max-lg:flex-col max-lg:items-stretch max-lg:rounded-2xl max-lg:bg-solid max-lg:shadow-2xl max-lg:p-3 lg:flex ${
              open ? 'max-lg:flex' : 'max-lg:hidden'
            }`}
          >
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={current === id ? 'true' : undefined}
                className="flex min-h-12 items-center rounded-xl px-4 font-medium text-quiet transition-colors hover:text-ink aria-[current]:bg-well aria-[current]:text-accent max-lg:text-lg lg:min-h-11 lg:rounded-lg"
              >
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 lg:justify-self-end">
            <button
              type="button"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={`Menu. You are at ${here}.`}
              onClick={() => setOpen(!open)}
              className="flex min-h-11 items-center gap-2.5 rounded-xl bg-well px-3.5 text-base font-medium lg:hidden"
            >
              {here}
              <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" aria-hidden="true">
                <path
                  d={open ? 'M4 4l12 12M16 4L4 16' : 'M2 5h16M2 10h16M2 15h16'}
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>
            <ThemeSwitch />
          </div>
        </div>
      </header>
    </>
  );
}
