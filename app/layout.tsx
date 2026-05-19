import type { Metadata } from 'next';
import type { ReactNode } from 'react';

import { PinpointsLoader } from '../components/pinpoints-loader';

import './globals.css';

export const metadata: Metadata = {
  title: 'Your Name — Portfolio',
  description: 'A personal portfolio and writing archive shipped with Caddi.',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="shell">
          <nav className="nav">
            <a href="/">Home</a>
            <a href="/articles">Articles</a>
            <a href="/#contact">Contact</a>
          </nav>
          {children}
        </div>
        <PinpointsLoader />
      </body>
    </html>
  );
}
