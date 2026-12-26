'use client';

import { useEffect } from 'react';

/** Lets each [data-reveal] block below the screen rise into place once, when it is reached. */
export default function Reveal() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let waiting = Array.from(document.querySelectorAll('[data-reveal]')).filter(
      (block) => block.getBoundingClientRect().top >= window.innerHeight,
    );
    const watcher = new IntersectionObserver(
      (entries) => {
        const last = Math.max(...entries.map((entry) => (entry.isIntersecting ? waiting.indexOf(entry.target) : -1)));
        /** Everything above it is shown too, so a jump down the page leaves no gaps behind. */
        for (const block of waiting.slice(0, last + 1)) {
          block.setAttribute('data-reveal', '');
          watcher.unobserve(block);
        }
        waiting = waiting.slice(last + 1);
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    for (const block of waiting) {
      block.setAttribute('data-reveal', 'waiting');
      watcher.observe(block);
    }
    return () => watcher.disconnect();
  }, []);
  return null;
}
