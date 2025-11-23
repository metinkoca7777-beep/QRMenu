import Link from 'next/link';

export default function OnboardingProducts() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Step 5: Add First Product</h1>
      <form className="space-y-3">
        <input className="w-full rounded border px-3 py-2" placeholder="Product name" />
        <textarea className="w-full rounded border px-3 py-2" placeholder="Description" />
        <input className="w-full rounded border px-3 py-2" placeholder="Price" />
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Save product</button>
      </form>
      <Link href="/onboarding/finish" className="text-sm text-blue-600">
        Finish & generate QR
      </Link>
    </div>
  );
}
