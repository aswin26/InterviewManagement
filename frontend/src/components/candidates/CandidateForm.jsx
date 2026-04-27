import { useState, useEffect } from 'react';
import FormInput from '../common/FormInput';
import FormSelect from '../common/FormSelect';
import Button from '../common/Button';
import { getJobs } from '../../api/jobsApi';

export default function CandidateForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    email: initialData?.email || '',
    phone: initialData?.phone || '',
    resume_link: initialData?.resume_link || '',
    job_id: initialData?.job_id || '',
  });
  const [jobs, setJobs] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    getJobs().then(setJobs).catch(() => {});
  }, []);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({ ...form, job_id: form.job_id || null });
    } catch (err) {
      setError(err);
    } finally {
      setSubmitting(false);
    }
  };

  const jobOptions = jobs.map((j) => ({ value: j.id, label: j.title }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">{error}</p>}
      <FormInput label="Full Name *" value={form.name} onChange={set('name')} required />
      <FormInput label="Email *" type="email" value={form.email} onChange={set('email')} required />
      <FormInput label="Phone" type="tel" value={form.phone} onChange={set('phone')} />
      <FormInput label="Resume Link" type="url" value={form.resume_link} onChange={set('resume_link')} placeholder="https://" />
      <FormSelect
        label="Applied Position"
        options={jobOptions}
        value={form.job_id}
        onChange={set('job_id')}
        placeholder="— Select a job —"
      />
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={submitting}>{submitting ? 'Saving…' : 'Save'}</Button>
      </div>
    </form>
  );
}
