import { useState, useEffect, useCallback } from 'react';
import { getFeedbackList, createFeedback, updateFeedback, deleteFeedback } from '../api/feedbackApi';

export function useFeedback(params) {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getFeedbackList(params);
      setFeedbackList(data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetch(); }, [fetch]);

  const add = async (payload) => { await createFeedback(payload); await fetch(); };
  const edit = async (id, payload) => { await updateFeedback(id, payload); await fetch(); };
  const remove = async (id) => { await deleteFeedback(id); await fetch(); };

  return { feedbackList, loading, error, add, edit, remove, refresh: fetch };
}
