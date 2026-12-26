'use client';

import Image from 'next/image';
import { useEffect, useRef, useState, type CSSProperties } from 'react';

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

/** A picture that opens large, with the page blurred behind it. Escape, the button or a click outside closes it. */
export default function Picture({ src, alt, width, height, className = '' }: Props) {
  const [large, setLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const box = dialog.current;
    if (!large || !box) return;
    /** The page stays still behind the picture, and doesn't shift when its scrollbar goes. */
    const page = document.documentElement;
    page.style.paddingRight = `${window.innerWidth - page.clientWidth}px`;
    page.style.overflow = 'hidden';
    box.showModal();
    /** Going back can hide this story, which would leave the page locked behind an unseen dialog. */
    const close = () => box.close();
    window.addEventListener('popstate', close);
    return () => {
      window.removeEventListener('popstate', close);
      page.style.paddingRight = '';
      page.style.overflow = '';
    };
  }, [large]);

  const close = () => dialog.current?.close();
  const size = { '--wide': `${width}px`, '--shape': width / height } as CSSProperties;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`See it large: ${alt}`}
        onClick={() => setLarge(true)}
        className="block w-full cursor-zoom-in rounded-xl transition-shadow hover:shadow-[0_0_0_3px_theme(colors.accent)]"
      >
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          className={`h-auto w-full rounded-xl border border-line ${className}`}
        />
      </button>
      {large && (
        <dialog
          ref={dialog}
          aria-label={alt}
          onClose={() => setLarge(false)}
          onClick={(event) => event.target === event.currentTarget && close()}
          className="large-picture"
          style={size}
        >
          <Image src={src} alt={alt} width={width} height={height} className="h-auto rounded-xl" />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute right-3 top-3 grid size-12 place-items-center rounded-full border border-line bg-solid text-ink hover:border-accent"
          >
            <svg viewBox="0 0 20 20" className="size-5" aria-hidden="true">
              <path d="M4 4l12 12M16 4L4 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
        </dialog>
      )}
    </>
  );
}
