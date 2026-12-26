import Shots from './Shots';
import Story, { Point } from './Story';
import { projects, wholedayShots } from '@/data/portfolio';

export default function Wholeday() {
  return (
    <Story project={projects.productivity}>
      <Point title="Why it’s needed">
        A list doesn’t know what time it is. It can’t point out what you missed or help you find a new time for it.
      </Point>
      <Shots title="It stays with you all day" shots={wholedayShots} />
      <Point title="When you’re not looking">
        Reminders still arrive with the window closed. Your plan never leaves your computer.
      </Point>
    </Story>
  );
}
