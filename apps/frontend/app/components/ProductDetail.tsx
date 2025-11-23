import Image from 'next/image';

export function ProductDetail() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="h-48 w-full overflow-hidden rounded-xl bg-gray-100 md:w-1/2">
          <Image
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
            alt="Lamb Shank"
            width={640}
            height={480}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="md:w-1/2">
          <h3 className="text-2xl font-semibold">Slow Cooked Lamb Shank</h3>
          <p className="mt-2 text-gray-600">
            Tender lamb braised for 6 hours, served with saffron rice, roasted vegetables, and mint yogurt.
          </p>
          <div className="mt-3 text-lg font-semibold text-blue-700">€24.00</div>
          <div className="mt-4 flex flex-wrap gap-2 text-xs text-gray-500">
            <span className="rounded-full bg-gray-100 px-3 py-1">allergens: dairy</span>
            <span className="rounded-full bg-gray-100 px-3 py-1">tag: signature</span>
          </div>
        </div>
      </div>
    </div>
  );
}
