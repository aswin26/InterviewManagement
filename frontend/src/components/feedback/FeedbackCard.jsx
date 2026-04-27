import Badge from '../common/Badge';
import Button from '../common/Button';

export default function FeedbackCard({ feedback, onDelete }) {
  const stars = '★'.repeat(feedback.rating) + '☆'.repeat(5 - feedback.rating);
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-5">
      <div className="flex items-start justify-between mb-3">
        <div>
          <span className="text-yellow-500 text-xl tracking-tight">{stars}</span>
          <span className="ml-2 text-sm text-gray-500">({feedback.rating}/5)</span>
        </div>
        <Badge value={feedback.recommendation} />
      </div>
      {feedback.notes && <p className="text-sm text-gray-700 mb-3">{feedback.notes}</p>}
      <div className="flex items-center justify-between text-xs text-gray-400">
        <span>{feedback.submitted_by ? `By ${feedback.submitted_by}` : 'Anonymous'}</span>
        <div className="flex items-center gap-2">
          <span>{new Date(feedback.created_at).toLocaleDateString()}</span>
          <Button variant="danger" onClick={() => onDelete(feedback.id)} className="py-0.5 px-2 text-xs">Delete</Button>
        </div>
      </div>
    </div>
  );
}
