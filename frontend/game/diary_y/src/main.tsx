import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { SettingsProvider } from '../../../contexts/settings-context';
import { GazeCursorProvider } from '../../../contexts/gaze-cursor-context';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SettingsProvider>
      <GazeCursorProvider showOverlay={false}>
        <App />
      </GazeCursorProvider>
    </SettingsProvider>
  </StrictMode>,
);
