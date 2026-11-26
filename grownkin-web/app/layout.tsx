import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Grownkin',
  description: 'Grow your life. Grow your companion.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
