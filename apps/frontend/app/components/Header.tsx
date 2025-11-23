'use client';

import Link from 'next/link';
import { useState } from 'react';
import { i18nConfig } from '../../i18n/config';

export function Header() {
  const [language, setLanguage] = useState(i18nConfig.defaultLocale);

  return (
    <header className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <button className="rounded-lg border px-3 py-2 text-sm">☰</button>
        <Link href="/" className="text-lg font-semibold">
          QMENU
        </Link>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <input
          className="w-full max-w-md rounded-full border border-gray-200 px-4 py-2 text-sm"
          placeholder="Search menu"
        />
      </div>
      <div className="flex items-center gap-2 text-sm">
        <span>Language</span>
        <select
          className="rounded border px-2 py-1"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          {i18nConfig.locales.map((loc) => (
            <option key={loc}>{loc.toUpperCase()}</option>
          ))}
        </select>
      </div>
    </header>
  );
}
