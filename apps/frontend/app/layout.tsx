import './globals.css';
import type { ReactNode } from 'react';
import { i18nConfig } from '../i18n/config';

export const metadata = {
  title: 'QMENU | Restaurant QR Menu SaaS',
  description: 'Multilingual QR menu builder and admin panel.'
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={i18nConfig.defaultLocale}>
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <div className="mx-auto max-w-6xl px-6 py-8 space-y-6">
          {children}
        </div>
      </body>
    </html>
  );
}
