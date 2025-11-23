const restaurants = [
  { name: 'Alemdar Restaurant', phone: '+90 212 555 0000', timezone: 'Europe/Istanbul' }
];

export default function AdminRestaurants() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Restaurants</h1>
          <p className="text-sm text-gray-600">Create and manage tenant settings.</p>
        </div>
        <button className="rounded bg-blue-600 px-4 py-2 text-sm text-white">New restaurant</button>
      </div>
      <div className="space-y-2">
        {restaurants.map((r) => (
          <div key={r.name} className="flex items-center justify-between rounded border border-gray-100 p-3">
            <div>
              <div className="font-semibold">{r.name}</div>
              <div className="text-xs text-gray-600">{r.phone} · {r.timezone}</div>
            </div>
            <button className="rounded border px-3 py-1 text-sm">Settings</button>
          </div>
        ))}
      </div>
    </div>
  );
}
