// Template: Split Screen
// Usage: Two-column layout with content on each side
// Best for: Comparisons, before/after, product + features

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const SplitScreenLayout: React.FC<{
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
  leftBackground?: string;
  rightBackground?: string;
  splitRatio?: number; // 0.5 = 50/50
}> = ({ 
  leftContent, 
  rightContent, 
  leftBackground = '#667eea',
  rightBackground = '#764ba2',
  splitRatio = 0.5
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Left side slide in
  const leftX = interpolate(
    frame,
    [0, 20],
    [-100, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Right side slide in
  const rightX = interpolate(
    frame,
    [10, 30],
    [100, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const leftOpacity = interpolate(
    frame,
    [0, 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const rightOpacity = interpolate(
    frame,
    [10, 30],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{
      display: 'flex',
      flexDirection: 'row',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <div style={{
        flex: splitRatio,
        backgroundColor: leftBackground,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        transform: `translateX(${leftX}px)`,
        opacity: leftOpacity,
      }}>
        {leftContent}
      </div>
      
      <div style={{
        flex: 1 - splitRatio,
        backgroundColor: rightBackground,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px',
        transform: `translateX(${rightX}px)`,
        opacity: rightOpacity,
      }}>
        {rightContent}
      </div>
    </AbsoluteFill>
  );
};

export default SplitScreenLayout;