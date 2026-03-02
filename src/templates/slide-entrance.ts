// Template: Slide From Side
// Usage: Elements entering from left/right/top/bottom
// Best for: Feature lists, side content, comparisons

import { interpolate } from 'remotion';

export const slideFromLeft = (
  frame: number,
  startFrame: number,
  distance: number = 200,
  duration: number = 20
) => {
  const translateX = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [-distance, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  return translateX;
};

export const slideFromRight = (
  frame: number,
  startFrame: number,
  distance: number = 200,
  duration: number = 20
) => {
  const translateX = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [distance, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  return translateX;
};

export const slideFromBottom = (
  frame: number,
  startFrame: number,
  distance: number = 100,
  duration: number = 20
) => {
  const translateY = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [distance, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  return translateY;
};

// Example usage:
// const slideX = slideFromLeft(frame, 30);
// <div style={{ transform: `translateX(${slideX}px)` }}>Content</div>