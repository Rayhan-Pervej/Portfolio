import Picture from './Picture';
import type { Shot } from '@/data/portfolio';

/** Three complete app screens side by side, each with one plain sentence. */
export default function Shots({ title, shots }: { title: string; shots: Shot[] }) {
  return (
    <div className="sheet mt-5 p-5 sm:mt-6 sm:p-10">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h4 className="subtitle">{title}</h4>
        <p className="text-quiet">Pick a picture to see it large.</p>
      </div>
      <ul className="mt-5 grid gap-x-6 gap-y-8 sm:mt-8 sm:gap-y-10 lg:grid-cols-3">
        {shots.map(({ title: name, text, src, alt }) => (
          <li key={name}>
            <Picture src={src} alt={alt} width={1840} height={1150} />
            <h5 className="mt-3 text-lg sm:mt-4 font-semibold leading-tight">{name}</h5>
            <p className="mt-1.5 text-pretty leading-snug text-quiet">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
