import Link from 'next/link';

const routes = [
  'dashboard',
  'restaurants',
  'categories',
  'products',
  'reviews',
  'loyalty',
  'rewards',
  'analytics'
];

export default function AdminIndex() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">Admin Panel</h1>
      <p className="text-sm text-gray-600">Manage restaurants, menus, and loyalty.</p>
      <div className="grid grid-cols-2 gap-3">
        {routes.map((route) => (
          <Link key={route} href={`/admin/${route}`} className="rounded border p-3 text-sm capitalize hover:bg-gray-50">
            {route}
          </Link>
        ))}
      </div>
    </div>
  );
}
