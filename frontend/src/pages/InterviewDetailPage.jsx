import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getInterview } from '../api/interviewsApi';
import { useFeedback } from '../hooks/useFeedback';
import InterviewDetail from '../components/interviews/InterviewDetail';
import FeedbackList from '../components/feedback/FeedbackList';

export default function InterviewDetailPage() {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [iLoading, setILoading] = useState(true);
  const [iError, setIError] = useState(null);

  const { feedbackList, loading: fLoading, add: addFeedback, remove: removeFeedback } = useFeedback({ interview_id: id });

  useEffect(() => {
    getInterview(id)
      .then(setInterview)
      .catch(setIError)
      .finally(() => setILoading(false));
  }, [id]);

  if (iLoading) return <p className="text-gray-500">Loading…</p>;
  if (iError) return <p className="text-red-600">Error: {iError}</p>;

  return (
    <div>
      <div className="mb-6">
        <Link to="/interviews" className="text-sm text-indigo-600 hover:underline">← Back to Interviews</Link>
        <h2 className="text-xl font-semibold text-gray-800 mt-2">
          Interview: {interview.candidate_name} — {interview.job_title}
        </h2>
      </div>
      <InterviewDetail interview={interview} />
      <div className="mt-8">
        {fLoading
          ? <p className="text-gray-500">Loading feedback…</p>
          : <FeedbackList feedbackList={feedbackList} interviewId={id} onAdd={addFeedback} onDelete={removeFeedback} />
        }
      </div>
    </div>
  );
}
