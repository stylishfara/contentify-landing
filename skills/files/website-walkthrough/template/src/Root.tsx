import React from 'react';
import { Composition } from 'remotion';
import { Walkthrough, totalFrames } from './Walkthrough';
import { FPS, HEIGHT, WIDTH } from './theme';
import storyboard from './storyboard.json';
import type { Storyboard } from './types';

const board = storyboard as Storyboard;

export const RemotionRoot: React.FC = () => (
  <Composition
    id="Walkthrough"
    component={Walkthrough}
    durationInFrames={totalFrames(board)}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
    defaultProps={{ board }}
  />
);
