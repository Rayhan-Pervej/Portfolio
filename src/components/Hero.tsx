import Image from 'next/image';
import Icon from './Icon';
import { person } from '@/data/portfolio';

const links = [
  { icon: 'github', name: 'GitHub', url: person.github },
  { icon: 'linkedin', name: 'LinkedIn', url: person.linkedin },
] as const;

export default function Hero() {
  return (
    <section id="intro">
      <div className="page-width grid items-center gap-x-16 gap-y-7 pb-14 pt-6 lg:min-h-[calc(100svh-var(--menu))] lg:grid-cols-[minmax(0,1fr)_auto] lg:pb-24 lg:pt-8 xl:gap-x-24">
        <div className="max-lg:text-center">
          <p className="text-balance text-[1.0625rem] leading-snug text-quiet sm:inline-block sm:rounded-full sm:border sm:border-line sm:bg-glass sm:px-5 sm:py-2 sm:text-base/snug">
            I’m <span className="whitespace-nowrap font-medium text-ink">{person.name}</span>, a{' '}
            {person.role.toLowerCase()} in Dhaka.
          </p>
          <h1 className="mt-5 font-mono text-[clamp(1.75rem,9.3vw,3rem)] font-bold leading-[1.14] tracking-[-0.055em] [word-spacing:-0.16em] lg:mt-7 lg:text-[clamp(2.625rem,1.3rem+2.6vw,3.75rem)]">
            I <span className="text-accent">find</span> what wastes people’s time and{' '}
            <span className="text-accent">build</span>{' '}
            <span className="whitespace-nowrap text-result">something better.</span>
          </h1>
          <p className="mt-5 max-w-[40rem] text-balance text-[1.0625rem] leading-[1.6] text-quiet max-lg:mx-auto sm:text-xl/[1.6] lg:mt-6">
            I’ve built a campus assistant that answers students’ questions, a map maker that turns journeys into videos,
            and tools that keep freelancers, gyms and growing companies organised.
          </p>
          <div className="mt-7 flex flex-wrap gap-3 max-lg:justify-center lg:mt-9">
            <a href="#work" className="button-main max-sm:flex-1 max-sm:px-4">
              See my work
            </a>
            <a href={`mailto:${person.email}`} className="button-plain max-sm:flex-1 max-sm:px-4">
              Email me
            </a>
          </div>
          <ul className="mt-6 flex gap-3 max-lg:justify-center">
            {links.map(({ icon, name, url }) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className="round-link">
                  <Icon name={icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto size-40 animate-float max-lg:order-first sm:size-56 lg:size-[21rem] xl:size-[24rem]">
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-ring rounded-full bg-[conic-gradient(#8b5cf6,#22d3ee,#8b5cf6,#22d3ee,#8b5cf6)]"
          />
          <Image
            src={person.photo}
            alt="Rayhan Pervej in a dark suit and navy tie"
            width={1120}
            height={1400}
            priority
            className="absolute inset-[3px] size-[calc(100%-6px)] rounded-full border-4 border-page object-cover object-top lg:inset-1 lg:size-[calc(100%-8px)]"
          />
        </div>
      </div>
    </section>
  );
}
