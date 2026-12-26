'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from 'react';
import ChatIUB from './ChatIUB';
import CreativeHR from './CreativeHR';
import FettleDesk from './FettleDesk';
import GymFlow from './GymFlow';
import Mapimate from './Mapimate';
import Wholeday from './Wholeday';
import { projects, type FieldId } from '@/data/portfolio';

type Tab = 'all' | FieldId;

const list = Object.values(projects);
const tabs: { id: Tab; name: string }[] = [
  { id: 'all', name: 'All' },
  ...list.map(({ field, fieldName }) => ({ id: field, name: fieldName })),
];
const stories: Record<FieldId, () => JSX.Element> = {
  education: ChatIUB,
  creators: Mapimate,
  productivity: Wholeday,
  hr: CreativeHR,
  gyms: GymFlow,
  freelancers: FettleDesk,
};

export default function Work() {
  const [open, setOpen] = useState<Tab>('all');
  const section = useRef<HTMLElement>(null);
  const buttons = useRef<Partial<Record<Tab, HTMLButtonElement | null>>>({});

  /** A link such as /#creators opens that field, and so do the browser's back and forward buttons. */
  useEffect(() => {
    const follow = () => {
      const name = window.location.hash.slice(1);
      if (name in projects) {
        setOpen(name as FieldId);
        section.current?.scrollIntoView({ behavior: 'instant' });
      } else if (name === '' || name === 'work') setOpen('all');
    };
    if (window.location.hash) follow();
    window.addEventListener('popstate', follow);
    return () => window.removeEventListener('popstate', follow);
  }, []);

  const choose = useCallback((tab: Tab) => {
    setOpen(tab);
    window.history.pushState(null, '', tab === 'all' ? '#work' : `#${tab}`);
  }, []);

  const onKey = (event: KeyboardEvent) => {
    const now = tabs.findIndex(({ id }) => id === open);
    const next = { ArrowRight: now + 1, ArrowLeft: now - 1, Home: 0, End: tabs.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    const { id } = tabs[(next + tabs.length) % tabs.length];
    choose(id);
    buttons.current[id]?.focus();
  };

  const openStory = (event: MouseEvent, field: FieldId) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    choose(field);
    section.current?.scrollIntoView();
    buttons.current[field]?.focus({ preventScroll: true });
  };

  return (
    <section ref={section} id="work">
      <noscript>
        <style>{'[role=tablist]{display:none!important}[role=tabpanel][hidden]{display:block!important}'}</style>
      </noscript>
      <div className="page-width section">
        <h2 className="title">Work</h2>
        <p className="mx-auto mt-3 max-w-[48rem] text-balance text-center text-lg/[1.55] text-quiet">
          What I built, who it’s for and why it’s needed. Pick your field to see its story.
        </p>

        <div
          role="tablist"
          aria-label="Fields"
          onKeyDown={onKey}
          className="mt-7 flex flex-wrap justify-center gap-1.5 sm:mt-9 sm:gap-2 lg:gap-2.5"
        >
          {tabs.map(({ id, name }) => (
            <button
              key={id}
              ref={(button) => {
                buttons.current[id] = button;
              }}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={open === id}
              aria-controls={`panel-${id}`}
              tabIndex={open === id ? 0 : -1}
              onClick={() => choose(id)}
              className={`min-h-11 rounded-full border px-2.5 text-[0.9375rem] font-medium transition-colors sm:px-3.5 sm:text-base lg:px-5 ${
                open === id
                  ? 'gradient-fill border-transparent'
                  : 'border-line bg-glass text-quiet hover:border-accent hover:text-ink'
              }`}
            >
              {name}
            </button>
          ))}
        </div>

        <div role="tabpanel" id="panel-all" aria-labelledby="tab-all" hidden={open !== 'all'} className="mt-8 sm:mt-10">
          <ul className="grid gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-3">
            {list.map(({ field, fieldName, name, line, status, image }) => (
              <li key={field} data-reveal className="row-span-5 grid grid-rows-subgrid gap-y-0">
                <a
                  href={`#${field}`}
                  onClick={(event) => openStory(event, field)}
                  className="sheet sheet-link group row-span-5 grid grid-rows-subgrid gap-y-0 overflow-hidden"
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={1600}
                    height={1000}
                    className="h-auto w-full border-b border-line"
                  />
                  <h3 className="story-title px-5 pt-5">{name}</h3>
                  <p className="mt-3 flex flex-wrap content-start gap-1.5 px-5">
                    <span className="tone pill px-2.5 [--tone:var(--tone-violet)]">{fieldName}</span>{' '}
                    <span className="tone pill px-2.5 [--tone:var(--tone-cyan)]">{status}</span>
                  </p>
                  <p className="mt-4 text-balance px-5 text-quiet xl:pr-2 xl:text-base xl:tracking-[-0.01em]">{line}</p>
                  <p className="px-5 pb-5 pt-4 font-medium text-accent underline decoration-1 underline-offset-4 group-hover:decoration-2">
                    See the {name} story
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {list.map(({ field }) => {
          const Field = stories[field];
          return (
            <div
              key={field}
              role="tabpanel"
              id={`panel-${field}`}
              aria-labelledby={`tab-${field}`}
              hidden={open !== field}
              className="mt-8 sm:mt-10"
            >
              <Field />
            </div>
          );
        })}
      </div>
    </section>
  );
}
