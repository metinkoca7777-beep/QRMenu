import Link from 'next/link';

export default function OnboardingRestaurant() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Step 1: Create Restaurant</h1>
      <form className="space-y-3">
        <input className="w-full rounded border px-3 py-2" placeholder="Restaurant name" />
        <input className="w-full rounded border px-3 py-2" placeholder="Address" />
        <input className="w-full rounded border px-3 py-2" placeholder="Phone" />
        <button className="rounded bg-blue-600 px-4 py-2 text-white">Save & continue</button>
      </form>
      <Link href="/onboarding/language" className="text-sm text-blue-600">
        Next step
      </Link>
    </div>
  );
}
