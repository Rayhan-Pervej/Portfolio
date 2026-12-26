'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { questions } from '@/data/portfolio';

type When = 'before' | 'now';

/**
 * Where each question lies before: `side` is how far across the free space (0 to 1), `y` moves it to another row.
 * Every row holds one question, so none covers another. Phones only have room for a small nudge.
 */
const scatter = [
  { side: 0.9, y: '0rem', turn: '4deg', sx: '4%', sy: '1.4rem' },
  { side: 0.45, y: '4.5rem', turn: '-3deg', sx: '-1%', sy: '0.6rem' },
  { side: 0.04, y: '-4.5rem', turn: '-5deg', sx: '1%', sy: '0rem' },
];

export default function BeforeAndNow() {
  const [when, setWhen] = useState<When>('now');
  const stage = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();

  /** Starts scattered, then settles once when it comes into view. Without motion or script it is simply settled. */
  useEffect(() => {
    const box = stage.current;
    if (!box || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    // In a closed tab it has no place on the page yet, so it waits for the tab to open.
    if (box.offsetParent && box.getBoundingClientRect().top < window.innerHeight * 0.5) return;
    setWhen('before');
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watcher.disconnect();
        timer.current = setTimeout(() => setWhen('now'), 1600);
      },
      { rootMargin: '0px 0px -45% 0px' },
    );
    watcher.observe(box);
    return () => {
      watcher.disconnect();
      clearTimeout(timer.current);
    };
  }, []);

  const choose = (next: When) => {
    clearTimeout(timer.current);
    setWhen(next);
  };

  return (
    <div ref={stage} data-when={when} className="sheet mt-5 overflow-hidden p-5 pb-6 sm:mt-6 sm:p-10">
      <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
        <p className="subtitle text-balance" aria-live="polite">
          {when === 'before' ? 'Every question meant looking somewhere else' : 'Now there’s one place to ask all three'}
        </p>
        <div role="group" aria-label="Compare" className="flex rounded-full border border-line bg-well p-1">
          {(['before', 'now'] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={when === option}
              onClick={() => choose(option)}
              className={`min-h-11 rounded-full px-5 text-base font-medium transition-colors ${
                when !== option ? 'text-quiet hover:text-ink' : option === 'now' ? 'gradient-fill' : 'bg-well'
              }`}
            >
              {option === 'before' ? 'Before' : 'Now'}
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-6 space-y-5 sm:mt-9 [container-type:inline-size]">
        {questions.map(({ ask, place, gives }, i) => {
          const { side, y, turn, sx, sy } = scatter[i];
          const style = { '--n': i, '--side': side, '--y': y, '--turn': turn, '--sx': sx, '--sy': sy } as CSSProperties;
          return (
            <li
              key={ask}
              style={style}
              className="grid items-center gap-x-8 gap-y-2 md:grid-cols-[18.5rem_minmax(0,1fr)] lg:grid-cols-[21rem_minmax(0,1fr)]"
            >
              <p className="question relative w-fit rounded-xl bg-question px-5 py-3.5 text-lg font-medium leading-tight md:w-full">
                {ask}
              </p>
              <p
                className="answer pl-5 leading-snug md:pl-0 lg:grid lg:grid-cols-[12rem_minmax(0,1fr)] lg:text-lg"
                aria-hidden={when === 'before'}
              >
                <span className="font-semibold text-accent">{place}</span>
                <span className="block text-quiet">{gives}</span>
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
