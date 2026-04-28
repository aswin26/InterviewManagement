import { useState, useEffect, useCallback } from 'react';
import { getInterviews, createInterview, updateInterview, deleteInterview } from '../api/interviewsApi';

export function useInterviews(params) {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getInterviews(params);
      setInterviews(data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetch(); }, [fetch]);

  const add = async (payload) => { await createInterview(payload); await fetch(); };
  const edit = async (id, payload) => { await updateInterview(id, payload); await fetch(); };
  const remove = async (id) => { await deleteInterview(id); await fetch(); };

  return { interviews, loading, error, add, edit, remove, refresh: fetch };
}
