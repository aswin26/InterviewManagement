import { useState } from 'react';
import { useInterviews } from '../hooks/useInterviews';
import InterviewList from '../components/interviews/InterviewList';

export default function InterviewsPage() {
  const [statusFilter, setStatusFilter] = useState('');
  const params = statusFilter ? { status: statusFilter } : {};
  const { interviews, loading, error, add, edit, remove } = useInterviews(params);

  if (loading) return <p className="text-gray-500">Loading…</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return (
    <InterviewList
      interviews={interviews}
      onAdd={add}
      onEdit={edit}
      onDelete={remove}
      statusFilter={statusFilter}
      onStatusFilter={setStatusFilter}
    />
  );
}
