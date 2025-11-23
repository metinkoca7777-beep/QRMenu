import Link from 'next/link';

const steps = [
  { href: '/onboarding/restaurant', label: 'Step 1: Create Restaurant' },
  { href: '/onboarding/language', label: 'Step 3: Choose Languages' },
  { href: '/onboarding/categories', label: 'Step 4: Add First Category' },
  { href: '/onboarding/products', label: 'Step 5: Add First Product' },
  { href: '/onboarding/finish', label: 'Step 6: QR Code Generator' }
];

export default function OnboardingIndex() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Restaurant Onboarding</h1>
      <p className="text-sm text-gray-600">Guided flow to launch your QR menu.</p>
      <div className="space-y-2">
        {steps.map((step) => (
          <Link key={step.href} href={step.href} className="block rounded-lg border border-gray-100 p-3 text-sm hover:bg-gray-50">
            {step.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
