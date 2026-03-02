import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig, spring } from 'remotion';

export const MyComposition: React.FC<{
    titleText: string;
    descriptionText: string;
    audioUrl?: string;
}> = ({ titleText, descriptionText, audioUrl }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const scale = spring({
        fps,
        frame,
    });

    return (
        <AbsoluteFill
            style={{
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: 100,
                backgroundColor: 'white',
            }}
        >
            <div style={{ transform: `scale(${scale})` }}>
                <h1 style={{ color: 'black' }}>{titleText}</h1>
                <p style={{ fontSize: 50, color: 'gray' }}>{descriptionText}</p>

                {audioUrl && (
                    <audio src={audioUrl} autoPlay />
                )}
            </div>
        </AbsoluteFill>
    );
};
