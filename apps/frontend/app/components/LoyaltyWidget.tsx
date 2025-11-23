'use client';

import { computeTier } from '@qmenu/utils/loyalty';

export function LoyaltyWidget() {
  const xp = 135;
  const tier = computeTier(xp);
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Loyalty</h3>
          <p className="text-sm text-gray-600">XP: {xp} · Tier: {tier}</p>
        </div>
        <button className="rounded-full bg-blue-600 px-4 py-2 text-sm text-white">View Dashboard</button>
      </div>
      <div className="mt-3 h-2 w-full rounded-full bg-gray-100">
        <div className="h-2 rounded-full bg-blue-500" style={{ width: '45%' }} />
      </div>
      <p className="mt-2 text-xs text-gray-500">Earn XP via QR scans, reviews, orders, spins, and daily logins.</p>
    </div>
  );
}
