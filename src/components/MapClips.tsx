'use client';

import { useState } from 'react';
import Player from './Player';
import { mapClips } from '@/data/portfolio';

export default function MapClips() {
  const [chosen, setChosen] = useState(0);
  const { file, alt, text } = mapClips[chosen];

  return (
    <div className="sheet mt-5 p-5 sm:mt-6 sm:p-10">
      <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
        <h4 className="subtitle">Three videos made with it</h4>
        <div
          role="group"
          aria-label="Choose a video"
          className="flex flex-wrap rounded-full border border-line bg-well p-1"
        >
          {mapClips.map(({ name }, i) => (
            <button
              key={name}
              type="button"
              aria-pressed={i === chosen}
              onClick={() => setChosen(i)}
              className={`min-h-11 rounded-full px-4 text-base font-medium transition-colors sm:px-5 ${
                i === chosen ? 'gradient-fill' : 'text-quiet hover:text-ink'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <Player file={file} alt={alt} text={text} />
    </div>
  );
}
