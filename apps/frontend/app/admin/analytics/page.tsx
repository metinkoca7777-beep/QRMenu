export default function AdminAnalytics() {
  const cards = [
    { label: 'Scans', value: '1,240' },
    { label: 'Orders', value: '320' },
    { label: 'Reviews', value: '188' },
    { label: 'Spin Wins', value: '540' }
  ];
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Analytics</h1>
        <p className="text-sm text-gray-600">Track QR scans, loyalty, and menu engagement.</p>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded-2xl bg-white p-4 shadow-sm">
            <div className="text-xs uppercase text-gray-500">{card.label}</div>
            <div className="text-2xl font-semibold">{card.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
