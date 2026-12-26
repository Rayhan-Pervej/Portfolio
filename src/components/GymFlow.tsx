import Shots from './Shots';
import Story, { Point } from './Story';
import { gymflowShots, projects } from '@/data/portfolio';

export default function GymFlow() {
  return (
    <Story project={projects.gyms}>
      <Point title="Why it’s needed">
        When a gym runs on notebooks and spreadsheets, it’s easy to miss a membership that ran out or a payment that’s
        late.
      </Point>
      <Shots title="What an owner can see" shots={gymflowShots} />
      <Point title="How staff use it">
        They record a payment by cash, bKash, Nagad or card, and what’s owed updates by itself. Everyone sees only what
        their job needs.
      </Point>
    </Story>
  );
}
