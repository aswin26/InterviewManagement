import { useState } from 'react';
import FeedbackCard from './FeedbackCard';
import FeedbackForm from './FeedbackForm';
import Modal from '../common/Modal';
import Button from '../common/Button';
import EmptyState from '../common/EmptyState';

export default function FeedbackList({ feedbackList, interviewId, onAdd, onDelete }) {
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-800">Feedback</h3>
        <Button onClick={() => setShowAdd(true)}>+ Add Feedback</Button>
      </div>
      {feedbackList.length === 0
        ? <EmptyState message="No feedback submitted yet." />
        : (
          <div className="space-y-4">
            {feedbackList.map((f) => (
              <FeedbackCard key={f.id} feedback={f} onDelete={onDelete} />
            ))}
          </div>
        )
      }

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Submit Feedback">
        <FeedbackForm
          interviewId={interviewId}
          onSubmit={async (d) => { await onAdd(d); setShowAdd(false); }}
          onCancel={() => setShowAdd(false)}
        />
      </Modal>
    </div>
  );
}
