'use client';

import type {ReactNode} from 'react';
import {SettingsProvider} from '../../../contexts/settings-context';
import {GazeCursorProvider} from '../../../contexts/gaze-cursor-context';

export function GameProviders({children}: {children: ReactNode}) {
  return (
    <SettingsProvider>
      <GazeCursorProvider showOverlay={false}>{children}</GazeCursorProvider>
    </SettingsProvider>
  );
}
