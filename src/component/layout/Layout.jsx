
import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import BookingModal from '../blocks/BookingModal';
import Login from '../../screens/Login/Login.jsx';

export default function Layout() {
  const { pathname, hash, key } = useLocation();
  const [loginOpen, setLoginOpen] = useState(false);

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      return;
    }

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return (
    <>
      <Header onLoginClick={() => setLoginOpen(true)} />

      <main>
        <Outlet />
      </main>

      <Footer />

      <BookingModal />

      <Login
        isOpen={loginOpen}
        onClose={() => setLoginOpen(false)}
      />
    </>
  );
}
