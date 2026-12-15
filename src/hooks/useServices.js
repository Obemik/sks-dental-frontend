import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServices } from '../store/servicesSlice';

export function useServices() {
  const dispatch = useDispatch();
  const state = useSelector((store) => store.services);
  const retry = useCallback(() => dispatch(fetchServices()), [dispatch]);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  return { ...state, status: state.status === 'idle' ? 'loading' : state.status, retry };
}
