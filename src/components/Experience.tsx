import { experience } from '@/data/portfolio';

/** Work done for a company: words only, because the products belong to it and its clients. */
export default function Experience() {
  const { company, about, roles, work } = experience;
  return (
    <section id="experience">
      <div className="page-width section">
        <h2 className="title">Experience</h2>
        <div className="mt-9 grid gap-x-12 gap-y-9 sm:mt-12 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div data-reveal className="lg:sticky lg:top-24 lg:self-start">
            <h3 className="story-title">{company}</h3>
            <p className="mt-3 max-w-[32rem] text-lg/[1.55] text-quiet">{about}</p>
            <ol className="mt-7">
              {roles.map(({ title, when }) => (
                <li key={title} className="group relative pb-7 pl-9 last:pb-0">
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-[0.5625rem] top-2 w-px bg-gradient-to-b from-accent to-transparent group-last:hidden"
                  />
                  <span
                    aria-hidden="true"
                    className="gradient-fill absolute left-0 top-1 size-[1.1875rem] rounded-full after:absolute after:inset-[0.375rem] after:rounded-full after:bg-white"
                  />
                  <p className="text-lg font-semibold leading-snug">{title}</p>
                  <p className="small-print mt-1 text-quiet">{when}</p>
                </li>
              ))}
            </ol>
          </div>
          <ul className="space-y-5">
            {work.map(({ name, what, did }) => (
              <li key={name} data-reveal className="sheet p-5 sm:p-7">
                <div className="border-l-2 border-edge pl-4 sm:pl-5">
                  <h4 className="subtitle">{name}</h4>
                  <p className="mt-1.5 text-balance font-medium leading-[1.45] text-accent sm:text-lg/[1.45]">{what}</p>
                  <p className="mt-3 text-quiet">{did}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
