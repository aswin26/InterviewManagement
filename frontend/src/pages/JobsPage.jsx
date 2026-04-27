import { useJobs } from '../hooks/useJobs';
import JobList from '../components/jobs/JobList';

export default function JobsPage() {
  const { jobs, loading, error, add, edit, remove } = useJobs();

  if (loading) return <p className="text-gray-500">Loading…</p>;
  if (error) return <p className="text-red-600">Error: {error}</p>;

  return <JobList jobs={jobs} onAdd={add} onEdit={edit} onDelete={remove} />;
}
