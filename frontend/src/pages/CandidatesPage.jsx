import { useCandidates } from '../hooks/useCandidates';
import CandidateList from '../components/candidates/CandidateList';

export default function CandidatesPage() {
  const { candidates, loading, error, add, edit, remove } = useCandidates();

  if (loading) return <p className="text-gray-500">Loading…</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return <CandidateList candidates={candidates} onAdd={add} onEdit={edit} onDelete={remove} />;
}
