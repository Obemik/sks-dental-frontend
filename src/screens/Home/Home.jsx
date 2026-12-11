import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchServices } from '../../store/servicesSlice';

export default function Home() {
  const dispatch = useDispatch();
  const { items, status } = useSelector((state) => state.services);

  useEffect(() => {
    dispatch(fetchServices());
  }, [dispatch]);

  return (
    <section className="container">
      <h1>Популярні послуги</h1>

      {status === 'loading' && <p>Завантаження…</p>}
      {status === 'error' && <p>Не вдалося завантажити послуги</p>}
      {status === 'success' && items.length === 0 && <p>Послуг поки немає</p>}
      {status === 'success' && items.length > 0 && (
        <ul>
          {items.map((service) => (
            <li key={service.id}>{service.title}</li>
          ))}
        </ul>
      )}
    </section>
  );
}