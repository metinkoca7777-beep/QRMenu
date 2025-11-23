import { ReviewsModule } from '../../components/ReviewsModule';

export default function AdminReviews() {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Reviews Moderation</h1>
        <p className="text-sm text-gray-600">Approve, hide, and reply to guest feedback.</p>
      </div>
      <ReviewsModule />
    </div>
  );
}
