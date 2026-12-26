import Icon, { type IconName } from './Icon';
import { person } from '@/data/portfolio';

const details: { icon: IconName; tone: string; name: string; text: string; url?: string }[] = [
  { icon: 'linkedin', tone: 'blue', name: 'LinkedIn', text: 'linkedin.com/in/rayhanpervej', url: person.linkedin },
  { icon: 'github', tone: 'slate', name: 'GitHub', text: 'github.com/Rayhan-Pervej', url: person.github },
  { icon: 'pin', tone: 'cyan', name: 'Based in', text: 'Dhaka, Bangladesh' },
  { icon: 'briefcase', tone: 'violet', name: 'Working at', text: 'Shadhin Lab, as Software Engineer L-1' },
];

export default function Contact() {
  return (
    <section id="contact">
      <div className="page-width section flex flex-col justify-center md:min-h-[calc(100svh-var(--menu))]">
        <h2 className="title">Contact</h2>
        <div className="mt-9 grid gap-5 sm:mt-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div data-reveal className="sheet flex flex-col justify-center p-6 sm:p-10">
            <p className="text-balance font-mono text-[clamp(1.5rem,1.25rem+1.2vw,2.25rem)] font-bold leading-[1.2] tracking-[-0.05em] [word-spacing:-0.14em]">
              What’s wasting your time? Tell me about it.
            </p>
            <p className="mt-4 max-w-[34rem] text-lg/[1.6] text-quiet sm:mt-5 sm:text-xl/[1.6]">
              A job, a project or a problem you keep running into: they all start with an email.
            </p>
            <a
              href={`mailto:${person.email}`}
              className="button-main mt-7 min-h-14 self-start text-lg max-sm:w-full max-sm:px-3 sm:mt-9"
            >
              <Icon name="mail" />
              {person.email}
            </a>
          </div>
          <ul className="grid gap-3 sm:max-lg:grid-cols-2 lg:gap-4">
            {details.map(({ icon, tone, name, text, url }) => {
              const card = 'sheet flex h-full items-center gap-4 p-4 transition-colors duration-300 sm:px-5';
              const inside = (
                <>
                  <span className="tone tile">
                    <Icon name={icon} />
                  </span>
                  <span className="min-w-0 leading-snug">
                    <span className="block text-base leading-snug text-quiet">{name}</span>{' '}
                    <span className="block font-medium [overflow-wrap:anywhere]">{text}</span>
                  </span>
                </>
              );
              return (
                <li key={name} data-reveal style={{ '--tone': `var(--tone-${tone})` } as React.CSSProperties}>
                  {url ? (
                    <a href={url} target="_blank" rel="noopener noreferrer" className={`${card} hover:border-[--tone]`}>
                      {inside}
                    </a>
                  ) : (
                    <div className={card}>{inside}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
