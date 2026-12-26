import Icon from './Icon';
import { skills } from '@/data/portfolio';

const looks = [
  { icon: 'monitor', tone: 'var(--tone-green)' },
  { icon: 'server', tone: 'var(--tone-blue)' },
  { icon: 'phone', tone: 'var(--tone-amber)' },
  { icon: 'database', tone: 'var(--tone-slate)' },
  { icon: 'sparkles', tone: 'var(--tone-cyan)' },
  { icon: 'wrench', tone: 'var(--tone-violet)' },
] as const;

/** What each skill is for comes first, then the tools. The three rows line up across each row of skills. */
export default function Skills() {
  return (
    <section id="skills">
      <div className="page-width section">
        <h2 className="title">Skills</h2>
        <ul className="mt-9 grid gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {skills.map(({ name, use, tools }, i) => (
            <li
              key={name}
              data-reveal
              style={{ '--tone': looks[i].tone } as React.CSSProperties}
              className="sheet row-span-3 grid grid-rows-subgrid gap-y-4 p-5 sm:p-6"
            >
              <div className="flex items-center gap-4">
                <span className="tone tile">
                  <Icon name={looks[i].icon} />
                </span>
                <h3 className="subtitle">{name}</h3>
              </div>
              <p className="text-balance text-quiet">{use}</p>
              <ul aria-label={`Tools for ${name}`} className="flex flex-wrap content-start gap-2">
                {tools.map((tool) => (
                  <li key={tool} className="pill border border-line bg-well font-normal text-quiet">
                    {tool}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
