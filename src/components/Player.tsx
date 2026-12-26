'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A silent, looping clip that plays only while it can be seen, so nothing is downloaded before then.
 * Its text sits beside it on large screens, so the whole card fits on a laptop.
 */
export default function Player({ file, alt, text }: { file: string; alt: string; text: string }) {
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  /** Someone who pauses, or asks for less motion, isn't overruled by scrolling. */
  const wantsMotion = useRef(true);

  useEffect(() => {
    const player = video.current;
    if (!player) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) wantsMotion.current = false;
    const watcher = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) player.pause();
        else if (wantsMotion.current) player.play().catch(() => {});
      },
      { threshold: 0.35 },
    );
    watcher.observe(player);
    return () => watcher.disconnect();
  }, [file]);

  const toggle = () => {
    const player = video.current;
    if (!player) return;
    wantsMotion.current = player.paused;
    if (player.paused) player.play().catch(() => {});
    else player.pause();
  };

  return (
    <div className="mt-5 sm:mt-8 lg:grid lg:grid-cols-[3fr_2fr] lg:items-center lg:gap-10">
      <video
        key={file}
        ref={video}
        src={`/videos/${file}.mp4`}
        poster={`/videos/${file}.webp`}
        aria-label={alt}
        width={1600}
        height={900}
        preload="none"
        muted
        loop
        playsInline
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="aspect-video h-auto w-full rounded-xl bg-page object-cover"
      />
      <div className="mt-4 flex flex-col items-start justify-between gap-4 sm:flex-row sm:gap-8 lg:mt-0 lg:flex-col lg:gap-6">
        <p className="max-w-[32rem] text-pretty">{text}</p>
        <button type="button" onClick={toggle} className="button-main shrink-0">
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
    </div>
  );
}
