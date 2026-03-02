// Template: Spring Scale Entrance
// Usage: Bouncy entrance effect with scale
// Best for: Main titles, important elements, dramatic reveals

import { spring } from 'remotion';

export const springEntrance = (
  frame: number,
  fps: number,
  startFrame: number = 0,
  config = { damping: 10, stiffness: 100, mass: 1 }
) => {
  const delayedFrame = Math.max(0, frame - startFrame);
  const scale = spring({
    fps,
    frame: delayedFrame,
    config,
  });
  return scale;
};

// Example usage in component:
// const titleScale = springEntrance(frame, fps, 0);
// <div style={{ transform: `scale(${titleScale})` }}>{titleText}</div>