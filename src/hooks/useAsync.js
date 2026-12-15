import { useCallback, useEffect, useState } from 'react';

export function useAsync(fn) {
  const [state, setState] = useState({ status: 'loading', data: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;

    fn()
      .then((data) => active && setState({ status: 'success', data }))
      .catch((error) => active && setState({ status: 'error', data: null, error }));

    return () => {
      active = false;
    };
  }, [fn, attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading', data: null });
    setAttempt((n) => n + 1);
  }, []);

  return { ...state, retry };
}
