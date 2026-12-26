import BeforeAndNow from './BeforeAndNow';
import Story, { Point } from './Story';
import TeacherDots from './TeacherDots';
import { projects, ratings } from '@/data/portfolio';

export default function ChatIUB() {
  return (
    <Story project={projects.education}>
      <Point title="Why I built it">
        I studied there, and I had the same problem. The answers were spread across pages that weren’t made for quick
        questions.
      </Point>

      <BeforeAndNow />

      <div className="sheet mt-5 grid items-center p-5 sm:mt-6 sm:p-10 gap-x-16 gap-y-7 sm:gap-y-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="max-w-[36rem]">
          <h4 className="story-title">Students have left {ratings.total} ratings to help each other choose.</h4>
          <p className="mt-3 sm:mt-5 text-quiet">
            They cover {ratings.teachersRated} of the {ratings.teachersListed} teachers listed.
          </p>
        </div>
        <TeacherDots />
      </div>
    </Story>
  );
}
