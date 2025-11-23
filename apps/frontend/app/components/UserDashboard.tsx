export function UserDashboard() {
  return (
    <div className="rounded-2xl border bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold">User Dashboard</h3>
      <p className="mt-2 text-sm text-gray-600">Track orders, rewards, and loyalty XP in one place.</p>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        <div className="rounded-xl bg-gray-50 p-4">
          <div className="text-xs text-gray-500">Orders</div>
          <div className="text-2xl font-semibold">12</div>
        </div>
        <div className="rounded-xl bg-gray-50 p-4">
          <div className="text-xs text-gray-500">Rewards</div>
          <div className="text-2xl font-semibold">3 active</div>
        </div>
        <div className="rounded-xl bg-gray-50 p-4">
          <div className="text-xs text-gray-500">XP</div>
          <div className="text-2xl font-semibold">135</div>
        </div>
      </div>
    </div>
  );
}
