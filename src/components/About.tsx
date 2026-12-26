import Icon, { type IconName } from './Icon';
import { about } from '@/data/portfolio';

/** One look for each group of facts, in the order they come. The first award is the win. */
const looks: { columns: string; icons: IconName[]; tones: string[] }[] = [
  { columns: 'md:grid-cols-2', icons: ['graduation'], tones: ['var(--tone-violet)'] },
  { columns: '', icons: ['paper'], tones: ['var(--tone-cyan)'] },
  {
    columns: 'lg:grid-cols-3',
    icons: ['trophy', 'medal'],
    tones: ['var(--tone-amber)', 'var(--tone-slate)'],
  },
];

/** The person behind the work: what they like doing, then what others can check. */
export default function About() {
  return (
    <section id="about">
      <div className="page-width section">
        <h2 className="title">About</h2>
        <div className="mx-auto mt-6 max-w-[46rem] space-y-4 text-center text-lg/[1.6] sm:mt-8 sm:text-xl/[1.6]">
          {about.story.map((text) => (
            <p key={text} className="text-balance">
              {text}
            </p>
          ))}
        </div>

        <div className="mt-11 space-y-11 sm:mt-14 sm:space-y-14">
          {about.facts.map(({ name, items }, group) => {
            const { columns, icons, tones } = looks[group];
            return (
              <div key={name} data-reveal>
                <h3 className="story-title">{name}</h3>
                <ul className={`mt-5 grid gap-5 ${columns}`}>
                  {items.map(({ title, text, link }, i) => (
                    <li
                      key={title}
                      style={{ '--tone': tones[Math.min(i, tones.length - 1)] } as React.CSSProperties}
                      className={`sheet flex gap-4 p-5 sm:gap-5 sm:p-6 ${icons[0] === 'trophy' ? 'lg:flex-col' : ''}`}
                    >
                      <span className="tone tile">
                        <Icon name={icons[Math.min(i, icons.length - 1)]} className="size-6" />
                      </span>
                      <div>
                        <p className="text-pretty text-lg font-semibold leading-[1.35]">{title}</p>
                        <p className="mt-1.5 max-w-[44rem] text-quiet">{text}</p>
                        {link && (
                          <a
                            href={link.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="button-plain mt-4 min-h-11 px-5"
                          >
                            {link.label}
                            <Icon name="open" className="size-4" />
                          </a>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
