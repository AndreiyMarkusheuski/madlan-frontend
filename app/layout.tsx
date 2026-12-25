import type { Metadata } from 'next';

import './globals.scss';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: 'Madlan | המלצות להשקעה',
  description: 'כלים למציאת נכס שמתאים לאסטרטגיית ההשקעה שלך',
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="he" dir="rtl">
      <body>{children}</body>
    </html>
  );
}