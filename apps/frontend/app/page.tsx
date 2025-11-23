import Link from 'next/link';
import { Header } from '../components/Header';
import { CategoryTabs } from '../components/CategoryTabs';
import { ProductCarousel } from '../components/ProductCarousel';
import { LoyaltyWidget } from '../components/LoyaltyWidget';
import { SpinWinModal } from '../components/SpinWinModal';

const sampleCategories = ['Signature', 'Mains', 'Desserts', 'Drinks'];

export default function HomePage() {
  return (
    <main className="space-y-8">
      <Header />
      <section className="flex flex-col gap-4 rounded-2xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-semibold">Alemdar Restaurant – Sultanahmet</h1>
          <div className="text-sm text-gray-500">Multilingual QR Menu SaaS Demo</div>
        </div>
        <CategoryTabs categories={sampleCategories} />
        <ProductCarousel category="Signature" />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <article className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold">Interactive Menu</h2>
          <p className="mt-2 text-sm text-gray-600">
            Fully headless API-powered menu with recommendations, reviews, loyalty, and spin-to-win gamification.
          </p>
          <div className="mt-4 flex gap-3 text-sm text-blue-600">
            <Link href="/onboarding">Start onboarding</Link>
            <Link href="/admin">Go to Admin</Link>
            <Link href="/api">API Explorer</Link>
          </div>
        </article>
        <article className="rounded-2xl bg-white p-6 shadow-sm">
          <LoyaltyWidget />
          <div className="mt-4">
            <SpinWinModal />
          </div>
        </article>
      </section>
    </main>
  );
}
