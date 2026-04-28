import { useState, useEffect } from 'react';
import { getJobs } from '../api/jobsApi';
import { getCandidates } from '../api/candidatesApi';
import { getInterviews } from '../api/interviewsApi';

function StatCard({ label, value, color, loading }) {
  return (
    <div className={`bg-white rounded-lg shadow p-6 border-l-4 ${color}`}>
      <p className="text-sm font-medium text-gray-500">{label}</p>
      <p className="mt-2 text-3xl font-bold text-gray-900">
        {loading ? <span className="inline-block w-8 h-8 rounded bg-gray-200 animate-pulse" /> : value}
      </p>
    </div>
  );
}

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    Promise.all([
      getJobs({ status: 'open' }),
      getCandidates(),
      getInterviews({ status: 'scheduled' }),
      getInterviews({ status: 'completed' }),
    ])
      .then(([openJobs, candidates, upcoming, completed]) => {
        setStats({
          openJobs: openJobs.length,
          candidates: candidates.length,
          upcoming: upcoming.length,
          completed: completed.length,
        });
      })
      .catch((e) => setError(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <p className="text-gray-500 mb-6">Welcome back. Here's a summary of your hiring pipeline.</p>
      {error && <p className="text-sm text-red-600 mb-4">{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Open Jobs" value={stats?.openJobs} color="border-green-500" loading={loading} />
        <StatCard label="Total Candidates" value={stats?.candidates} color="border-blue-500" loading={loading} />
        <StatCard label="Upcoming Interviews" value={stats?.upcoming} color="border-indigo-500" loading={loading} />
        <StatCard label="Completed Interviews" value={stats?.completed} color="border-gray-400" loading={loading} />
      </div>
    </div>
  );
}
