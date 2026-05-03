import type { Metadata } from 'next'
import { Analytics } from '@vercel/analytics/next'
import { GazeRootProvider } from '@/components/gaze-root-provider'
import { ProfileProvider } from '@/contexts/profile-context'
import { SettingsProvider } from '@/contexts/settings-context'
import { VirtualKeyboardOverlay } from '@/components/virtual-keyboard-overlay'
import EyeMouseUI from '@/components/eye-mouse/eye-mouse-ui'
import './globals.css'

export const metadata: Metadata = {
  title: 'Focus2 - 로그인',
  description: 'Focus2 로그인 페이지',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ko">
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
      </head>
      <body className="font-sans antialiased">
        <SettingsProvider>
          <ProfileProvider>
            <GazeRootProvider>
              {children}
              <VirtualKeyboardOverlay />
              <EyeMouseUI />
            </GazeRootProvider>
          </ProfileProvider>
        </SettingsProvider>
        <Analytics />
      </body>
    </html>
  )
}
