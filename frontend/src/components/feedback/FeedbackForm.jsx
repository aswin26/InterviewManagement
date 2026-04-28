import { useState } from 'react';
import FormSelect from '../common/FormSelect';
import FormTextarea from '../common/FormTextarea';
import FormInput from '../common/FormInput';
import Button from '../common/Button';

const RECOMMENDATION_OPTIONS = [
  { value: 'hire', label: 'Hire' },
  { value: 'no_hire', label: 'No Hire' },
  { value: 'hold', label: 'Hold' },
];

export default function FeedbackForm({ interviewId, initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    interview_id: interviewId || initialData?.interview_id || '',
    rating: initialData?.rating || '',
    notes: initialData?.notes || '',
    recommendation: initialData?.recommendation || 'hold',
    submitted_by: initialData?.submitted_by || '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await onSubmit({ ...form, rating: Number(form.rating) });
    } catch (err) {
      setError(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded">{error}</p>}
      <div className="flex flex-col gap-1">
        <label className="text-sm font-medium text-gray-700">Rating *</label>
        <div className="flex gap-2">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className="cursor-pointer">
              <input
                type="radio"
                name="rating"
                value={n}
                checked={Number(form.rating) === n}
                onChange={set('rating')}
                className="sr-only"
                required
              />
              <span className={`block w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold border-2 transition-colors ${
                Number(form.rating) === n
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white border-gray-300 text-gray-600 hover:border-indigo-400'
              }`}>
                {n}
              </span>
            </label>
          ))}
        </div>
      </div>
      <FormSelect label="Recommendation *" options={RECOMMENDATION_OPTIONS} value={form.recommendation} onChange={set('recommendation')} />
      <FormTextarea label="Notes" value={form.notes} onChange={set('notes')} rows={4} />
      <FormInput label="Submitted By" value={form.submitted_by} onChange={set('submitted_by')} placeholder="Interviewer name" />
      <div className="flex justify-end gap-3 pt-2">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit Feedback'}</Button>
      </div>
    </form>
  );
}
