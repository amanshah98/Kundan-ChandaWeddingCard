import React from 'react';
import { MusicPlayer } from '../MusicPlayer';

interface MusicToggleProps {
  autoPlayTrigger?: boolean;
}

export const MusicToggle: React.FC<MusicToggleProps> = () => {
  return <MusicPlayer />;
};
