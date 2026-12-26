import Icon from './Icon';
import { person } from '@/data/portfolio';

const links = [
  { icon: 'github', name: 'GitHub', url: person.github },
  { icon: 'linkedin', name: 'LinkedIn', url: person.linkedin },
  { icon: 'mail', name: 'Email me', url: `mailto:${person.email}` },
] as const;

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="page-width flex flex-col items-center justify-between gap-5 py-8 text-base md:grid md:grid-cols-3">
        <p className="text-quiet max-md:text-center">
          <span className="block font-mono text-lg font-bold tracking-[-0.04em] text-ink [word-spacing:-0.14em]">
            © {person.name}
          </span>
          {person.role} in Dhaka
        </p>
        <ul className="flex justify-center gap-3">
          {links.map(({ icon, name, url }) => (
            <li key={name}>
              <a
                href={url}
                {...(url.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                aria-label={name}
                className="round-link"
              >
                <Icon name={icon} />
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#intro"
          className="inline-flex min-h-11 items-center gap-2 font-medium text-quiet transition-colors hover:text-ink md:justify-self-end"
        >
          Back to top
          <Icon name="up" className="size-4" />
        </a>
      </div>
    </footer>
  );
}
