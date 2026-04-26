import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles
import { SettingsProvider } from '../../../contexts/settings-context';
import { GazeCursorProvider } from '../../../contexts/gaze-cursor-context';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-serif' });

export const metadata: Metadata = {
  title: 'Eye-Tracking Tart Decorator',
  description: 'A 3D interactive tart decoration game designed for eye-tracking calibration.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased" suppressHydrationWarning>
        <SettingsProvider>
          {/* 전역 드웰 링은 DwellActionButton(파란 링)과 중복되므로 끔 — 시선 좌표·WebSocket은 그대로 */}
          <GazeCursorProvider showOverlay={false}>{children}</GazeCursorProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
