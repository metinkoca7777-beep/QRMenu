'use client';

import { useState } from 'react';

const demo = [
  { name: 'Izgara Köfte', desc: 'Charcoal grilled meatballs with spices.', price: 11.5 },
  { name: 'Pide Mix', desc: 'Boat-shaped flatbread with mixed toppings.', price: 9.0 }
];

export function ProductAccordionList() {
  const [open, setOpen] = useState<string | null>(demo[0].name);
  return (
    <div className="divide-y divide-gray-100 rounded-2xl border bg-white">
      {demo.map((item) => (
        <button
          key={item.name}
          onClick={() => setOpen(open === item.name ? null : item.name)}
          className="w-full p-4 text-left"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{item.name}</div>
              {open === item.name && <p className="text-sm text-gray-600">{item.desc}</p>}
            </div>
            <div className="text-sm text-gray-700">€{item.price.toFixed(2)}</div>
          </div>
        </button>
      ))}
    </div>
  );
}
