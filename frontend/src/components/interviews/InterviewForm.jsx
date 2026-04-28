import { useState, useEffect } from 'react';
import FormInput from '../common/FormInput';
import FormSelect from '../common/FormSelect';
import FormTextarea from '../common/FormTextarea';
import Button from '../common/Button';
import { getCandidates } from '../../api/candidatesApi';
import { getJobs } from '../../api/jobsApi';

const TYPE_OPTIONS = [
  { value: 'phone', label: 'Phone' },
  { value: 'video', label: 'Video' },
  { value: 'onsite', label: 'Onsite' },
];

const STATUS_OPTIONS = [
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'completed', label: 'Completed' },
  { value: 'cancelled', label: 'Cancelled' },
];

function toDatetimeLocal(str) {
  if (!str) return '';
  const d = new Date(str);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

export default function InterviewForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    candidate_id: initialData?.candidate_id || '',
    job_id: initialData?.job_id || '',
    scheduled_at: toDatetimeLocal(initialData?.scheduled_at) || '',
    interviewer_name: initialData?.interviewer_name || '',
    type: initialData?.type || 'video',
    status: initialData?.status || 'scheduled',
    notes: initialData?.notes || '',
  });
  const [candidates, setCandidates] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([getCandidates(), getJobs()])
      .then(([c, j]) => { setCandidates(c); setJobs(j); })
      .catch(() => {});
  }, []);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit(form);
    } catch (err) {
      setError(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">{error}</p>}
      <FormSelect
        label="Candidate *"
        options={candidates.map((c) => ({ value: c.id, label: c.name }))}
        value={form.candidate_id}
        onChange={set('candidate_id')}
        placeholder="— Select candidate —"
        required
      />
      <FormSelect
        label="Job *"
        options={jobs.map((j) => ({ value: j.id, label: j.title }))}
        value={form.job_id}
        onChange={set('job_id')}
        placeholder="— Select job —"
        required
      />
      <FormInput label="Scheduled Date & Time *" type="datetime-local" value={form.scheduled_at} onChange={set('scheduled_at')} required />
      <FormInput label="Interviewer Name *" value={form.interviewer_name} onChange={set('interviewer_name')} required />
      <div className="grid grid-cols-2 gap-4">
        <FormSelect label="Type" options={TYPE_OPTIONS} value={form.type} onChange={set('type')} />
        <FormSelect label="Status" options={STATUS_OPTIONS} value={form.status} onChange={set('status')} />
      </div>
      <FormTextarea label="Notes" value={form.notes} onChange={set('notes')} rows={3} />
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={submitting}>{submitting ? 'Saving…' : 'Save'}</Button>
      </div>
    </form>
  );
}
