import { ratings } from '@/data/portfolio';

/** One dot for each teacher. Rated ones come first, so no dot points at a real person. */
export default function TeacherDots() {
  const { teachersRated, teachersListed, asOf } = ratings;
  return (
    <figure>
      <div
        role="img"
        aria-label={`${teachersRated} of ${teachersListed} teachers have been rated by students`}
        className="grid grid-cols-[repeat(auto-fill,minmax(0.8rem,1fr))] gap-[0.3rem] sm:grid-cols-[repeat(auto-fill,minmax(1.05rem,1fr))] sm:gap-1.5"
      >
        {Array.from({ length: teachersListed }, (_, i) => (
          <span
            key={i}
            className={`aspect-square rounded-full ${i < teachersRated ? 'bg-rated' : 'border-2 border-dot'}`}
          />
        ))}
      </div>
      <figcaption className="mt-4 text-balance text-base text-quiet">
        Each dot is a teacher. Filled dots have been rated by students, as of {asOf}.
      </figcaption>
    </figure>
  );
}
