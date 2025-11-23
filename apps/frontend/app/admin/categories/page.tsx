const categories = [
  { name: 'Starters', order: 1 },
  { name: 'Mains', order: 2 }
];

export default function AdminCategories() {
  return (
    <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-semibold">Categories</h1>
          <p className="text-sm text-gray-600">Reorder and manage categories.</p>
        </div>
        <button className="rounded bg-blue-600 px-4 py-2 text-sm text-white">Add category</button>
      </div>
      <div className="space-y-2">
        {categories.map((c) => (
          <div key={c.name} className="flex items-center justify-between rounded border border-gray-100 p-3">
            <span className="font-semibold">{c.order}. {c.name}</span>
            <div className="flex gap-2">
              <button className="rounded border px-2 py-1 text-xs">Edit</button>
              <button className="rounded border px-2 py-1 text-xs">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
