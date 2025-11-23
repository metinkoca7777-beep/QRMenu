'use client';

import Image from 'next/image';
import { useMemo } from 'react';

const demoProducts = [
  { name: 'Ottoman Kebab', price: 18, tag: 'Chef special' },
  { name: 'Meze Platter', price: 12, tag: 'Shareable' },
  { name: 'Baklava', price: 8, tag: 'Dessert' }
];

export function ProductCarousel({ category }: { category: string }) {
  const products = useMemo(() => demoProducts, [category]);
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {products.map((product) => (
        <div key={product.name} className="rounded-xl border border-gray-100 bg-gradient-to-br from-white to-gray-50 p-4 shadow-sm">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{category}</span>
            <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-700">{product.tag}</span>
          </div>
          <div className="mt-3 text-lg font-semibold">{product.name}</div>
          <div className="mt-1 text-gray-600">€{product.price.toFixed(2)}</div>
          <div className="mt-3 h-32 w-full overflow-hidden rounded-lg bg-gray-100">
            <Image src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0" alt={product.name} width={400} height={240} className="h-full w-full object-cover" />
          </div>
        </div>
      ))}
    </div>
  );
}
