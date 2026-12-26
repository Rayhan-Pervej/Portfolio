import type { ReactNode } from 'react';
import Icon from './Icon';
import Picture from './Picture';
import type { Project } from '@/data/portfolio';

/** Every story opens and closes the same way. What happens between is its own. */
export default function Story({ project, children }: { project: Project; children: ReactNode }) {
  const { name, line, about, url, urlNote, image, inside, tools } = project;
  return (
    <article>
      <div className="sheet grid items-center gap-x-10 gap-y-7 p-5 sm:p-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:p-10">
        <div className="max-w-[36rem]">
          <h3 className="font-mono text-[clamp(1.625rem,1.4rem+0.9vw,2.125rem)] font-bold leading-[1.15] tracking-[-0.045em] [word-spacing:-0.14em]">
            {name}
          </h3>
          <p className="mt-3 text-balance text-xl/[1.4] font-medium sm:mt-4 sm:text-[1.3125rem]">{line}</p>
          <p className="mt-3 text-quiet sm:mt-4">{about}</p>
          {url && (
            <a href={url} target="_blank" rel="noopener noreferrer" className="button-main mt-6 sm:mt-7">
              Visit {name}
              <Icon name="open" className="size-4" />
            </a>
          )}
          {urlNote && <p className="mt-3 text-quiet">{urlNote}</p>}
        </div>
        <Picture src={image.src} alt={image.alt} width={1600} height={1000} />
      </div>

      {children}

      <details className="sheet group mt-5 sm:mt-6">
        <summary className="flex min-h-[4rem] cursor-pointer list-none items-center justify-between gap-3 rounded-2xl px-5 py-4 text-base font-medium max-sm:px-4 sm:px-10 sm:text-lg [&::-webkit-details-marker]:hidden">
          For engineers: how it works inside
          <svg
            viewBox="0 0 20 20"
            className="size-5 shrink-0 text-accent transition-transform group-open:rotate-180"
            aria-hidden="true"
          >
            <path d="M4 7l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        </summary>
        <div className="max-w-[48rem] px-5 pb-6 sm:px-10 sm:pb-8">
          <ul className="list-disc space-y-3 pl-5 marker:text-accent">
            {inside.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <p className="small-print mt-5 text-quiet">Built with {tools}.</p>
        </div>
      </details>
    </article>
  );
}

/** One plain point, big enough to read at a glance. */
export function Point({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="sheet mt-5 grid gap-x-10 gap-y-2 p-5 sm:mt-6 sm:p-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
      <h4 className="subtitle">{title}</h4>
      <p className="text-lg/[1.6] text-quiet">{children}</p>
    </div>
  );
}
