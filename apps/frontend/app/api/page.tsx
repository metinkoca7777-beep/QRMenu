const routes = [
  'POST /auth/login',
  'POST /auth/register',
  'GET /restaurants',
  'POST /spin',
  'POST /upload/image'
];

export default function ApiIndex() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-2xl font-semibold">API Explorer</h1>
      <p className="text-sm text-gray-600">Standalone REST API built with NestJS and Prisma.</p>
      <ul className="space-y-2 text-sm text-gray-700">
        {routes.map((route) => (
          <li key={route} className="rounded border border-gray-100 p-3">
            {route}
          </li>
        ))}
      </ul>
    </div>
  );
}
