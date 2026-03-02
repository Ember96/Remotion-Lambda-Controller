// Template: Fade In
// Usage: Standard entrance animation for text and elements
// Best for: Titles, subtitles, simple reveals

import { interpolate } from 'remotion';

export const fadeIn = (frame: number, startFrame: number, duration: number = 15) => {
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  return opacity;
};

// Example usage in component:
// const titleOpacity = fadeIn(frame, 0, 20);
// <h1 style={{ opacity: titleOpacity }}>{titleText}</h1>