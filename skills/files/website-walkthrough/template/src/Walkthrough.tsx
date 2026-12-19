import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { Background, ThemeContext } from './components';
import { SceneView } from './scenes';
import { FPS, defaults } from './theme';
import type { Storyboard, Theme } from './types';

export const sceneFrames = (seconds: number) => Math.max(1, Math.round(seconds * FPS));

export const totalFrames = (board: Storyboard) =>
  board.scenes.reduce((sum, s) => sum + sceneFrames(s.duration), 0);

export const Walkthrough: React.FC<{ board: Storyboard }> = ({ board }) => {
  const theme: Theme = { ...defaults, ...(board.theme ?? {}) } as Theme;
  let from = 0;
  return (
    <ThemeContext.Provider value={theme}>
      <AbsoluteFill>
        <Background />
        {board.soundtrack ? <Audio src={staticFile(board.soundtrack)} /> : null}
        {board.scenes.map((scene, i) => {
          const dur = sceneFrames(scene.duration);
          const start = from;
          from += dur;
          return (
            <Sequence key={i} from={start} durationInFrames={dur} name={`${i + 1} ${scene.type}`}>
              <SceneView scene={scene} />
            </Sequence>
          );
        })}
      </AbsoluteFill>
    </ThemeContext.Provider>
  );
};
