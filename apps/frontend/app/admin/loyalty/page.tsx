import { LoyaltyWidget } from '../../components/LoyaltyWidget';

export default function AdminLoyalty() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Loyalty Management</h1>
        <p className="text-sm text-gray-600">Configure XP rules, tiers, and user status.</p>
      </div>
      <LoyaltyWidget />
    </div>
  );
}
