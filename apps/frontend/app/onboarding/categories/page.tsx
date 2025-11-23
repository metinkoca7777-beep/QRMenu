import Link from 'next/link';

export default function OnboardingCategories() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Step 4: Add First Category</h1>
      <form className="space-y-3">
        <input className="w-full rounded border px-3 py-2" placeholder="Category name" />
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Save category</button>
      </form>
      <Link href="/onboarding/products" className="text-sm text-blue-600">
        Next: add product
      </Link>
    </div>
  );
}
