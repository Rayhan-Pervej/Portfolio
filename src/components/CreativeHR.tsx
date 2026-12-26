import Shots from './Shots';
import Story, { Point } from './Story';
import { creativeHrShots, projects } from '@/data/portfolio';

export default function CreativeHR() {
  return (
    <Story project={projects.hr}>
      <Point title="Why it’s needed">
        Leave, pay and tax follow Bangladesh’s own rules, and many people would rather work in Bangla. I built it around
        both. It works out income tax, festival bonuses and provident fund by those rules.
      </Point>
      <Shots title="What HR can see in one place" shots={creativeHrShots} />
      <Point title="What it takes care of">
        Leave, attendance, payroll and hiring, in one place. AI helps with the slow parts: it prepares leave requests,
        points out unusual pay before it’s approved, and reads CVs to suggest who fits the job. A person always decides.
      </Point>
    </Story>
  );
}
