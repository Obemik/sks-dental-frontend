import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './component/layout/Layout';
import Doctor from './screens/Doctor/Doctor';
import Doctors from './screens/Doctors/Doctors';
import Home from './screens/Home/Home';
import Service from './screens/Service/Service';
import Services from './screens/Services/Services';
import Stub from './screens/Stub';

const UiKit = import.meta.env.DEV ? lazy(() => import('./screens/UiKit/UiKit')) : null;

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<Stub title="Про нас" />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<Service />} />
        <Route path="doctors" element={<Doctors />} />
        <Route path="doctors/:slug" element={<Doctor />} />
        <Route path="prices" element={<Stub title="Ціни" />} />
        <Route path="contacts" element={<Stub title="Контакти" />} />
        <Route path="reviews" element={<Stub title="Відгуки" />} />
        <Route path="military" element={<Stub title="Військовим та ветеранам" />} />
        <Route path="promotions" element={<Stub title="Акції та спецпропозиції" />} />
        <Route path="faq" element={<Stub title="Питання та відповіді" />} />
        <Route path="login" element={<Stub title="Вхід" />} />
        {UiKit && (
          <Route
            path="ui-kit"
            element={
              <Suspense fallback={null}>
                <UiKit />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<Stub title="Сторінку не знайдено" />} />
      </Route>
    </Routes>
  );
}

export default App;