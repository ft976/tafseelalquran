
import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";
import { BackgroundEffects } from '@/components/background-effects';
import { ConditionalLayout } from '@/components/conditional-layout';


export const metadata: Metadata = {
  title: 'Tafseel-al-Quran',
  description: 'Explore the Quran with search and audio.',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&family=Noto+Naskh+Arabic:wght@400;700&display=swap" rel="stylesheet" />
        <link href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <BackgroundEffects />

        <div className="moon" aria-hidden="true">
          <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" className="moon-svg">
            <defs>
              <radialGradient id="g" cx="30%" cy="30%">
                <stop offset="0%" stopColor="#fffbe6" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#ffd68a" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#ffd68a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="42" cy="40" r="24" fill="url(#g)" />
            <path d="M60 40a22 22 0 1 1-28-22 28 28 0 1 0 28 22z" fill="#fffef8" opacity="0.95" />
          </svg>
        </div>

        <div className="mosque" aria-hidden="true">
          <svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMid slice" className="mosque-svg">
            <g fill="none" fillRule="evenodd">
              <rect width="1600" height="300" fill="transparent"></rect>
              <path d="M0 260 C120 200 220 200 300 240 C420 280 480 250 620 250 C760 250 820 210 980 220 C1140 230 1220 200 1400 250 L1600 260 L1600 300 L0 300 Z"
                fill="rgba(6,18,34,0.85)" />
              <g fill="rgba(255,215,130,0.12)">
                <ellipse cx="300" cy="160" rx="80" ry="45" />
                <ellipse cx="620" cy="140" rx="110" ry="60" />
                <ellipse cx="980" cy="150" rx="90" ry="50" />
              </g>
              <g fill="rgba(6,18,34,0.95)">
                <rect x="270" y="140" width="40" height="120" rx="6" />
                <rect x="940" y="140" width="40" height="120" rx="6" />
                <rect x="580" y="120" width="40" height="160" rx="6" />
              </g>
              <g fill="rgba(255,215,130,0.06)">
                <path d="M280 120 q30 -40 60 0" />
                <path d="M960 120 q30 -40 60 0" />
              </g>
            </g>
          </svg>
        </div>

        <div className="lanterns" aria-hidden="true">
          <div className="lantern lantern-1"></div>
          <div className="lantern lantern-2"></div>
        </div>

        <ConditionalLayout>
          {children}
        </ConditionalLayout>

        <Toaster />
      </body>
    </html>
  );
}
