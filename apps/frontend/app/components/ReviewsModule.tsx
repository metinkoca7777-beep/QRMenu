'use client';

import { useState } from 'react';

const reviews = [
  { user: 'Selin', rating: 5, comment: 'Amazing flavors and fast service!' },
  { user: 'Diego', rating: 4, comment: 'Loved the meze variety.' }
];

export function ReviewsModule() {
  const [text, setText] = useState('');
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">Reviews</h3>
      <div className="mt-3 space-y-3">
        {reviews.map((r) => (
          <div key={r.user} className="rounded-xl border border-gray-100 p-3">
            <div className="flex items-center justify-between text-sm font-semibold">
              <span>{r.user}</span>
              <span>{'★'.repeat(r.rating)}</span>
            </div>
            <p className="text-sm text-gray-600">{r.comment}</p>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-2">
        <input
          className="flex-1 rounded border px-3 py-2 text-sm"
          placeholder="Share your experience"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="rounded bg-blue-600 px-4 py-2 text-sm text-white">Submit</button>
      </div>
    </div>
  );
}
