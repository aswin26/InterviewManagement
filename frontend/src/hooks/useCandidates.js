import { useState, useEffect, useCallback } from 'react';
import { getCandidates, createCandidate, updateCandidate, deleteCandidate } from '../api/candidatesApi';

export function useCandidates(params) {
  const [candidates, setCandidates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCandidates(params);
      setCandidates(data);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(params)]);

  useEffect(() => { fetch(); }, [fetch]);

  const add = async (payload) => { await createCandidate(payload); await fetch(); };
  const edit = async (id, payload) => { await updateCandidate(id, payload); await fetch(); };
  const remove = async (id) => { await deleteCandidate(id); await fetch(); };

  return { candidates, loading, error, add, edit, remove, refresh: fetch };
}
