import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GazeCursorProvider } from '../../../contexts/gaze-cursor-context';
import { SettingsProvider } from '../../../contexts/settings-context';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <GazeCursorProvider showOverlay={false}>
        <App />
      </GazeCursorProvider>
    </SettingsProvider>
  </StrictMode>,
);
