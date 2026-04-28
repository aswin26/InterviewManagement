import { useState } from 'react';
import { Link } from 'react-router-dom';
import Table from '../common/Table';
import Badge from '../common/Badge';
import Button from '../common/Button';
import ConfirmDialog from '../common/ConfirmDialog';
import Modal from '../common/Modal';
import InterviewForm from './InterviewForm';

export default function InterviewList({ interviews, onAdd, onEdit, onDelete, statusFilter, onStatusFilter }) {
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const columns = [
    { key: 'candidate_name', label: 'Candidate' },
    { key: 'job_title', label: 'Job' },
    { key: 'scheduled_at', label: 'Scheduled', render: (r) => new Date(r.scheduled_at).toLocaleString() },
    { key: 'interviewer_name', label: 'Interviewer' },
    { key: 'type', label: 'Type', render: (r) => <Badge value={r.type} /> },
    { key: 'status', label: 'Status', render: (r) => <Badge value={r.status} /> },
    {
      key: 'actions', label: '',
      render: (r) => (
        <div className="flex gap-2">
          <Link to={`/interviews/${r.id}`}>
            <Button variant="secondary">View</Button>
          </Link>
          <Button variant="secondary" onClick={() => setEditTarget(r)}>Edit</Button>
          <Button variant="danger" onClick={() => setDeleteTarget(r)}>Delete</Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <div className="flex gap-2">
          {['', 'scheduled', 'completed', 'cancelled'].map((s) => (
            <button
              key={s || 'all'}
              onClick={() => onStatusFilter(s)}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                statusFilter === s
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {s ? s.charAt(0).toUpperCase() + s.slice(1) : 'All'}
            </button>
          ))}
        </div>
        <Button onClick={() => setShowAdd(true)}>+ Schedule Interview</Button>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <Table columns={columns} rows={interviews} emptyMessage="No interviews scheduled." />
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Schedule Interview">
        <InterviewForm onSubmit={async (d) => { await onAdd(d); setShowAdd(false); }} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Interview">
        {editTarget && (
          <InterviewForm
            initialData={editTarget}
            onSubmit={async (d) => { await onEdit(editTarget.id, d); setEditTarget(null); }}
            onCancel={() => setEditTarget(null)}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => onDelete(deleteTarget.id)}
        message={`Delete this interview with "${deleteTarget?.candidate_name}"? This cannot be undone.`}
      />
    </div>
  );
}
