'use client';

import { useState } from 'react';

export function CategoryTabs({ categories }: { categories: string[] }) {
  const [active, setActive] = useState(categories[0]);
  return (
    <div className="flex gap-2 overflow-x-auto pb-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => setActive(category)}
          className={`rounded-full px-4 py-2 text-sm font-medium shadow-sm transition ${
            active === category ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700'
          }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
