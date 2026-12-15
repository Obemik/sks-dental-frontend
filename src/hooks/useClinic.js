import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchClinic } from '../store/clinicSlice';

export function useClinic() {
  const dispatch = useDispatch();
  const state = useSelector((store) => store.clinic);
  const retry = useCallback(() => dispatch(fetchClinic()), [dispatch]);

  useEffect(() => {
    dispatch(fetchClinic());
  }, [dispatch]);

  return { ...state, status: state.status === 'idle' ? 'loading' : state.status, retry };
}
