import Link from 'next/link';
import { i18nConfig } from '../../../i18n/config';

export default function OnboardingLanguage() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Step 3: Choose Languages</h1>
      <div className="grid grid-cols-3 gap-3">
        {i18nConfig.locales.map((locale) => (
          <label key={locale} className="flex items-center gap-2 rounded border p-3">
            <input type="checkbox" defaultChecked={locale === i18nConfig.defaultLocale} />
            <span className="text-sm uppercase">{locale}</span>
          </label>
        ))}
      </div>
      <Link href="/onboarding/categories" className="rounded bg-blue-600 px-4 py-2 text-white">
        Continue
      </Link>
    </div>
  );
}
