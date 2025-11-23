import { UserDashboard } from '../../components/UserDashboard';
import { RecommendationEngine } from '../../components/RecommendationEngine';

export default function AdminDashboard() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-2xl font-semibold">Dashboard</h1>
        <p className="text-sm text-gray-600">Operational snapshot of QMENU tenants.</p>
      </div>
      <UserDashboard />
      <RecommendationEngine />
    </div>
  );
}
