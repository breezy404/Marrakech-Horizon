import { useState, useEffect, useCallback } from 'react';

function useApi(fetchFn, deps = []) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const refetch = useCallback(() => {
    setLoading(true);
    fetchFn()
      .then(res => {
        setData(res.data);
        setError(null);
      })
      .catch(() => setError('Failed to fetch data'))
      .finally(() => setLoading(false));
  }, deps);

  useEffect(() => {
    refetch();
  }, deps);

  return { data, loading, error, refetch };
}

export default useApi; 