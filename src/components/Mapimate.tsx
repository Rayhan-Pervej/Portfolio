import MapClips from './MapClips';
import Story, { Point } from './Story';
import { projects } from '@/data/portfolio';

export default function Mapimate() {
  return (
    <Story project={projects.creators}>
      <Point title="Why it’s needed">
        A moving map explains a journey in seconds. But many free tools add a watermark, lower the quality or limit how
        many videos you can make.
      </Point>
      <MapClips />
      <Point title="How you use it">
        Start from a finished template, change the places, colours and timing, then download the video in up to 4K.
      </Point>
    </Story>
  );
}
