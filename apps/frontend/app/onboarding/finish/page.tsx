import Link from 'next/link';

export default function OnboardingFinish() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-xl font-semibold">Step 6: QR Code Generator</h1>
      <p className="text-sm text-gray-600">Download your QR code and place it on tables.</p>
      <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50">
        <span className="text-gray-500">[QR Code placeholder]</span>
      </div>
      <Link href="/admin" className="rounded bg-blue-600 px-4 py-2 text-white">
        Go to Admin Panel
      </Link>
    </div>
  );
}
