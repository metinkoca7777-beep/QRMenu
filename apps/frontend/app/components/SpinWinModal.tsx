'use client';

import { useState } from 'react';
import { spinReward } from '@qmenu/utils/loyalty';

export function SpinWinModal() {
  const [reward, setReward] = useState('');
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Spin & Win</h3>
          <p className="text-sm text-gray-600">Gamified rewards for your diners.</p>
        </div>
        <button
          className="rounded-full bg-gradient-to-r from-fuchsia-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white"
          onClick={() => setReward(spinReward().type)}
        >
          Spin now
        </button>
      </div>
      {reward && <p className="mt-3 text-sm text-green-700">You won: {reward}</p>}
    </div>
  );
}
