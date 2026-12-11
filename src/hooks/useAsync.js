import { useCallback, useEffect, useState } from 'react';

// Стан запиту для екранів з даними: 'loading' | 'success' | 'error'.
// retry() повторює запит (кнопка «Спробувати ще» у стані помилки).
//
// fn має бути стабільною (оголошена поза компонентом або через useCallback),
// інакше ефект запускатиметься на кожен рендер.
export function useAsync(fn) {
  const [state, setState] = useState({ status: 'loading', data: null });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Якщо компонент зник або запит перезапустили, стару відповідь ігноруємо
    let active = true;

    fn()
      .then((data) => active && setState({ status: 'success', data }))
      .catch(() => active && setState({ status: 'error', data: null }));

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
