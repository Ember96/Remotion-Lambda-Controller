import React from 'react';
import { registerRoot } from 'remotion';
import { Composition } from 'remotion';
import { MyComposition } from './Composition';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="HelloWorld"
        component={MyComposition}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          titleText: 'Welcome to Remotion',
          descriptionText: 'This is a parameterized video.',
          audioUrl: '',
        }}
      />
    </>
  );
};

registerRoot(RemotionRoot);
