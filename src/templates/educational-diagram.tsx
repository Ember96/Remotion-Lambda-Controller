// Template: Educational Diagram
// Usage: Visual diagrams with connected elements
// Best for: ABA concepts, flow charts, process explanations

import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, Sequence } from 'remotion';

interface BoxProps {
  label: string;
  description: string;
  color: string;
  delay: number;
}

export const EducationalDiagram: React.FC<{
  boxes: BoxProps[];
  showArrows?: boolean;
  layout?: 'horizontal' | 'vertical';
  backgroundColor?: string;
}> = ({ 
  boxes, 
  showArrows = true,
  layout = 'horizontal',
  backgroundColor = '#f8fafc'
}) => {
  const frame = useCurrentFrame();

  const isHorizontal = layout === 'horizontal';

  return (
    <AbsoluteFill style={{
      backgroundColor,
      display: 'flex',
      flexDirection: isHorizontal ? 'row' : 'column',
      justifyContent: 'center',
      alignItems: 'center',
      gap: '40px',
      padding: '60px',
      fontFamily: 'system-ui, -apple-system, sans-serif',
    }}>
      {boxes.map((box, index) => (
        <React.Fragment key={index}>
          <Sequence from={box.delay}>
            <DiagramBox {...box} />
          </Sequence>
          
          {showArrows && index < boxes.length - 1 && (
            <Sequence from={box.delay + 15}>
              <Arrow direction={isHorizontal ? 'right' : 'down'} />
            </Sequence>
          )}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

const DiagramBox: React.FC<BoxProps> = ({ label, description, color }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    fps,
    frame,
    config: { damping: 12, stiffness: 150 }
  });

  return (
    <div style={{
      backgroundColor: color,
      borderRadius: '16px',
      padding: '30px',
      minWidth: '250px',
      textAlign: 'center',
      boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
      transform: `scale(${scale})`,
    }}>
      <h3 style={{
        color: 'white',
        fontSize: 32,
        margin: '0 0 10px 0',
        fontWeight: 700,
      }}>
        {label}
      </h3>
      <p style={{
        color: 'rgba(255,255,255,0.9)',
        fontSize: 18,
        margin: 0,
        lineHeight: 1.4,
      }}>
        {description}
      </p>
    </div>
  );
};

const Arrow: React.FC<{ direction: 'right' | 'down' }> = ({ direction }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, 10],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const isHorizontal = direction === 'right';

  return (
    <div style={{
      opacity,
      fontSize: '48px',
      color: '#64748b',
      transform: isHorizontal ? 'none' : 'rotate(90deg)',
    }}>
      →
    </div>
  );
};

import { spring, interpolate } from 'remotion';

export default EducationalDiagram;