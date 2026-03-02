// Template: Staggered List
// Usage: Animate list items one after another
// Best for: Feature lists, bullet points, step-by-step guides

import { interpolate } from 'remotion';

export const staggeredItem = (
  frame: number,
  itemIndex: number,
  staggerDelay: number = 10,
  duration: number = 15
) => {
  const startFrame = itemIndex * staggerDelay;
  const opacity = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  
  const translateY = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [30, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );
  
  return { opacity, translateY };
};

// Example usage with array of items:
// const items = ['Feature 1', 'Feature 2', 'Feature 3'];
// {items.map((item, i) => {
//   const animation = staggeredItem(frame, i, 15);
//   return (
//     <div style={{ 
//       opacity: animation.opacity,
//       transform: `translateY(${animation.translateY}px)`
//     }}>
//       {item}
//     </div>
//   );
// })}