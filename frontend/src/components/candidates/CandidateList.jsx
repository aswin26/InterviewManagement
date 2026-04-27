import { useState } from 'react';
import Table from '../common/Table';
import Button from '../common/Button';
import ConfirmDialog from '../common/ConfirmDialog';
import Modal from '../common/Modal';
import CandidateForm from './CandidateForm';

export default function CandidateList({ candidates, onAdd, onEdit, onDelete }) {
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone', render: (r) => r.phone || '—' },
    { key: 'job_title', label: 'Applied For', render: (r) => r.job_title || '—' },
    {
      key: 'resume_link', label: 'Resume',
      render: (r) => r.resume_link
        ? <a href={r.resume_link} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">View</a>
        : '—',
    },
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
        <Button onClick={() => setShowAdd(true)}>+ Add Candidate</Button>
      </div>
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <Table columns={columns} rows={candidates} emptyMessage="No candidates yet." />
      </div>

      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Candidate">
        <CandidateForm onSubmit={async (d) => { await onAdd(d); setShowAdd(false); }} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Candidate">
        {editTarget && (
          <CandidateForm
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
        message={`Delete candidate "${deleteTarget?.name}"? This cannot be undone.`}
      />
    </div>
  );
}
