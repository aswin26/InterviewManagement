import { useState } from 'react';
import Table from '../common/Table';
import Badge from '../common/Badge';
import Button from '../common/Button';
import ConfirmDialog from '../common/ConfirmDialog';
import Modal from '../common/Modal';
import JobForm from './JobForm';

export default function JobList({ jobs, onAdd, onEdit, onDelete }) {
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'department', label: 'Department', render: (r) => r.department || '—' },
    { key: 'status', label: 'Status', render: (r) => <Badge value={r.status} /> },
    { key: 'created_at', label: 'Created', render: (r) => new Date(r.created_at).toLocaleDateString() },
    {
      key: 'actions', label: '',
      render: (r) => (
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => setEditTarget(r)}>Edit</Button>
          <Button variant="danger" onClick={() => setDeleteTarget(r)}>Delete</Button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-end mb-4">
        <Button onClick={() => setShowAdd(true)}>+ Add Job</Button>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <Table columns={columns} rows={jobs} emptyMessage="No job postings yet." />
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="New Job Posting">
        <JobForm onSubmit={async (d) => { await onAdd(d); setShowAdd(false); }} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Job Posting">
        {editTarget && (
          <JobForm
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
        message={`Delete job "${deleteTarget?.title}"? This cannot be undone.`}
      />
    </div>
  );
}
