import { useState, useEffect, useCallback } from 'react';
import { getJobs, createJob, updateJob, deleteJob } from '../api/jobsApi';

export function useJobs(params) {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getJobs(params);
      setJobs(data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetch(); }, [fetch]);

  const add = async (payload) => { await createJob(payload); await fetch(); };
  const edit = async (id, payload) => { await updateJob(id, payload); await fetch(); };
  const remove = async (id) => { await deleteJob(id); await fetch(); };

  return { jobs, loading, error, add, edit, remove, refresh: fetch };
}
