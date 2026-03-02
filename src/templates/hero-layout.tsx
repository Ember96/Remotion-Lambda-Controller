// Template: Hero Layout
// Usage: Full-screen centered content with background
// Best for: Title cards, welcome screens, main messages

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

export const HeroLayout: React.FC<{
  titleText: string;
  descriptionText: string;
  backgroundColor?: string;
  textColor?: string;
  accentColor?: string;
}> = ({ 
  titleText, 
  descriptionText, 
  backgroundColor = '#667eea',
  textColor = '#ffffff',
  accentColor = '#764ba2'
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title animation
  const titleScale = spring({
    fps,
    frame,
    config: { damping: 12, stiffness: 150 }
  });

  // Description fade in
  const descriptionOpacity = interpolate(
    frame,
    [20, 35],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const descriptionY = interpolate(
    frame,
    [20, 35],
    [20, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{
      background: `linear-gradient(135deg, ${backgroundColor} 0%, ${accentColor} 100%)`,
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      <div style={{
        transform: `scale(${titleScale})`,
        textAlign: 'center',
        padding: '60px',
        maxWidth: '1600px',
      }}>
        <h1 style={{
          fontSize: 100,
          fontWeight: 700,
          color: textColor,
          margin: '0 0 30px 0',
          textShadow: '3px 3px 6px rgba(0,0,0,0.3)',
          lineHeight: 1.2,
        }}>
          {titleText}
        </h1>
        
        <p style={{
          fontSize: 48,
          color: textColor,
          margin: 0,
          opacity: descriptionOpacity,
          transform: `translateY(${descriptionY}px)`,
          lineHeight: 1.4,
        }}>
          {descriptionText}
        </p>
      </div>
    </AbsoluteFill>
  );
};

export default HeroLayout;