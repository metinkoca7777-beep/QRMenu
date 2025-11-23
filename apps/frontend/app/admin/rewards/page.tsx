import { SpinWinModal } from '../../components/SpinWinModal';

export default function AdminRewards() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Rewards</h1>
        <p className="text-sm text-gray-600">Create reward templates and outcomes.</p>
      </div>
      <SpinWinModal />
    </div>
  );
}
