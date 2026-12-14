export const clinic = {
  name: 'Dentist Clinic',
  phone: '+38 (067) 432-18-90',
  phoneHref: 'tel:+380674321890',
  address: 'м. Вінниця, вул. Соборна, 45',
  hours: 'Пн–Сб: 09:00 – 20:00',
};

export const serviceLinks = [
  { to: '/services/implantation', label: 'Імплантація зубів' },
  { to: '/services/caries-treatment', label: 'Лікування та реставрація' },
  { to: '/services/whitening', label: 'Професійне відбілювання' },
  { to: '/services/aligners', label: 'Вирівнювання прикусу' },
  { to: '/services/veneers', label: 'Вініри та естетика' },
  { to: '/services/pediatric', label: 'Дитяча стоматологія' },
];

export const aboutLinks = [
  { to: '/about', label: 'Про клініку' },
  { to: '/doctors', label: 'Наші лікарі' },
  { to: '/military', label: 'Військовим та ветеранам' },
  { to: '/promotions', label: 'Акції та спецпропозиції' },
  { to: '/faq', label: 'Питання та відповіді' },
  { to: '/reviews', label: 'Відгуки пацієнтів' },
];

export const footerServiceLinks = [
  { to: '/services/implantation', label: 'Імплантація зубів' },
  { to: '/services/caries-treatment', label: 'Лікування та реставрація' },
  { to: '/services/professional-hygiene', label: 'Професійна гігієна' },
  { to: '/services/aligners', label: 'Вирівнювання прикусу' },
  { to: '/services/veneers', label: 'Естетична стоматологія' },
  { to: '/services/pediatric', label: 'Дитяча стоматологія' },
];

export const navLinks = [
  { to: '/', label: 'Головна' },
  { to: '/services', label: 'Послуги', menu: serviceLinks },
  { to: '/about', label: 'Про нас', menu: aboutLinks },
  { to: '/doctors', label: 'Наші лікарі' },
  { to: '/prices', label: 'Ціни' },
  { to: '/contacts', label: 'Контакти' },
];
