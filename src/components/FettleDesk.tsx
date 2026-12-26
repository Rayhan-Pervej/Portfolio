import Shots from './Shots';
import Story, { Point } from './Story';
import { fettledeskShots, projects } from '@/data/portfolio';

export default function FettleDesk() {
  return (
    <Story project={projects.freelancers}>
      <Point title="Why it’s needed">
        One message can hold a whole job and its deadline. A day later, it’s buried under other chats.
      </Point>
      <Shots title="From message to payment" shots={fettledeskShots} />
      <Point title="What it keeps track of">
        Every job, deadline and payment, for each client. It reads dates the way people type them, so “kal lagbe”
        becomes tomorrow.
      </Point>
    </Story>
  );
}
