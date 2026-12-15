import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { openBooking } from '../../store/bookingSlice';
import AppointmentModal from '../../component/blocks/AppointmentModal';
import FaqItem from '../../component/blocks/FaqItem';
import OpeningHours from '../../component/blocks/OpeningHours';
import QuickBooking from '../../component/blocks/QuickBooking';
import ReviewsPanel from '../../component/blocks/ReviewsPanel';
import BenefitCard from '../../component/cards/BenefitCard';
import CrmDatePicker, { toDateKey } from '../../component/crm/CrmDatePicker';
import DentalChart from '../../component/crm/DentalChart';
import MedicalAlert from '../../component/crm/MedicalAlert';
import MetricCard from '../../component/crm/MetricCard';
import Alert from '../../component/ui/Alert';
import Button from '../../component/ui/Button';
import Checkbox from '../../component/ui/Checkbox';
import { OptionCard, SegmentedToggle } from '../../component/ui/Choice';
import DateInput from '../../component/ui/DateInput';
import DropdownMenu from '../../component/ui/DropdownMenu';
import FilterTag from '../../component/ui/FilterTag';
import Icon, { iconNames } from '../../component/ui/Icon';
import {
  CommandButton,
  FloatingButton,
  HeartToggle,
  IconToggle,
  SocialButton,
} from '../../component/ui/IconButtons';
import Input from '../../component/ui/Input';
import Figure from '../../component/ui/Figure';
import NavList from '../../component/ui/NavList';
import NumberStepper from '../../component/ui/NumberStepper';
import Pagination from '../../component/ui/Pagination';
import PriceTable from '../../component/ui/PriceTable';
import Rating from '../../component/ui/Rating';
import PasswordInput from '../../component/ui/PasswordInput';
import { PaginationDots, ProgressBar, Slider, StepProgress } from '../../component/ui/Progress';
import Radio from '../../component/ui/Radio';
import SearchInput from '../../component/ui/SearchInput';
import Select from '../../component/ui/Select';
import Textarea from '../../component/ui/Textarea';
import TimeSlot from '../../component/ui/TimeSlot';
import Toast from '../../component/ui/Toast';
import Toggle from '../../component/ui/Toggle';
import { aboutLinks } from '../../data/clinic';
import styles from './UiKit.module.css';

const serviceLinks = [
  { to: '/services/implantation', label: 'Імплантація зубів' },
  { to: '/services/whitening', label: 'Професійне відбілювання' },
];

const prices = [
  { id: 1, title: 'Консультація', price: 0, priceFrom: false },
  { id: 2, title: 'Встановлення імпланта', price: 14500, priceFrom: true },
];

const doctors = [
  'Олександр Коваленко',
  'Ірина Мельник',
  'Андрій Шевчук',
  'Марія Бондаренко',
  'Дмитро Ткаченко',
  'Олена Кравченко',
  'Сергій Литвиненко',
  'Наталія Савченко',
].map((name) => ({ value: name, label: name }));

const cabinetItems = [
  { value: 'profile', label: 'Мій профіль' },
  { value: 'visits', label: 'Мої візити' },
  { value: 'documents', label: 'Документи' },
  { value: 'loyalty', label: 'Картка лояльності' },
];

const today = new Date();
const visitDates = [2, 5, 9, 16, 23].map((day) => toDateKey(new Date(today.getFullYear(), today.getMonth(), day)));

function Section({ title, children }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>{title}</h2>
      <div className={styles.row}>{children}</div>
    </section>
  );
}

export default function UiKit() {
  const dispatch = useDispatch();
  const [doctor, setDoctor] = useState();
  const [slot, setSlot] = useState('10:00');
  const [page, setPage] = useState(2);
  const [tag, setTag] = useState('Усі');
  const [checked, setChecked] = useState(true);
  const [radio, setRadio] = useState('a');
  const [toggle, setToggle] = useState(true);
  const [password, setPassword] = useState('');
  const [note, setNote] = useState('');
  const [count, setCount] = useState(1);
  const [slider, setSlider] = useState(40);
  const [dot, setDot] = useState(1);
  const [option, setOption] = useState('consult');
  const [segment, setSegment] = useState('day');
  const [sorted, setSorted] = useState(false);
  const [liked, setLiked] = useState(false);
  const [service, setService] = useState('implant');
  const [cabinet, setCabinet] = useState('visits');
  const [teeth, setTeeth] = useState({ '1.6': 'caries', '2.4': 'treated', '3.6': 'implant' });
  const [date, setDate] = useState(today);
  const [modal, setModal] = useState(null);

  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>UI Kit</h1>

      <Section title="Типографіка">
        <div className={styles.stack}>
          <p style={{ font: 'var(--type-h1)' }}>H1 Desktop</p>
          <p style={{ font: 'var(--type-compact-h1)' }}>H1 Site compact 36</p>
          <p style={{ font: 'var(--type-compact-body)' }}>Body Site compact 14 — Open Sans</p>
          <p style={{ font: 'var(--type-inter-h1)' }}>Inter H1</p>
          <p style={{ font: 'var(--type-inter-body)' }}>Inter Body</p>
        </div>
      </Section>

      <Section title="Іконки">
        {iconNames.map((name) => (
          <span key={name} className={styles.icon} title={name}>
            <Icon name={name} />
          </span>
        ))}
      </Section>

      <Section title="Кнопки">
        {['primary', 'secondary', 'ghost', 'gold', 'bronze'].map((variant) => (
          <div key={variant} className={styles.stack}>
            {['sm', 'md', 'lg'].map((size) => (
              <Button key={size} variant={variant} size={size} arrow>
                {variant} {size}
              </Button>
            ))}
            <Button variant={variant} disabled>
              disabled
            </Button>
          </div>
        ))}
        <div className={styles.stack}>
          <CommandButton tone="white">caption here</CommandButton>
          <CommandButton tone="primary">caption here</CommandButton>
          <CommandButton tone="mint">caption here</CommandButton>
          <CommandButton tone="aqua" disabled>
            caption here
          </CommandButton>
        </div>
        <div className={styles.stack}>
          <FloatingButton label="Додати" />
          <FloatingButton label="Додати" shape="square" />
          <FloatingButton label="Додати" disabled />
          <IconToggle label="Сортувати" pressed={sorted} onChange={setSorted} />
          <HeartToggle liked={liked} onChange={setLiked} />
        </div>
        <div className={styles.stack}>
          {['facebook', 'twitter', 'linkedin'].map((network) => (
            <div key={network} className={styles.inline}>
              <SocialButton network={network} href="#" />
              <SocialButton network={network} href="#" filled />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Поля">
        <div className={styles.form}>
          <Input label="Ваше ім'я" placeholder="Введіть ваше ім'я" />
          <Input label="Помилка" defaultValue="А" error="Ім’я має містити щонайменше 2 літери" />
          <Input label="Вимкнене" placeholder="Недоступно" disabled />
          <Input label="Золоте" placeholder="Для військових" tone="gold" />
          <Select label="Вибір лікаря" placeholder="Оберіть лікаря" options={doctors} value={doctor} onChange={setDoctor} />
          <Select label="Select з помилкою" options={doctors} error="Оберіть лікаря" />
        </div>
        <div className={styles.form}>
          <SearchInput label="Пошук" />
          <PasswordInput label="Пароль" showMeter value={password} onChange={(e) => setPassword(e.target.value)} />
          <DateInput label="Дата візиту" />
          <NumberStepper label="Кількість" value={count} onChange={setCount} min={0} max={10} />
          <Textarea label="Коментар" maxLength={100} value={note} onChange={(e) => setNote(e.target.value)} />
        </div>
        <div className={styles.stack}>
          <Checkbox label="Звичайний чекбокс" checked={checked} onChange={(e) => setChecked(e.target.checked)} />
          <Checkbox label="Модальний чекбокс" appearance="outlined" defaultChecked />
          <Checkbox label="Золотий" appearance="outlined" tone="gold" defaultChecked />
          <Checkbox label="Помилка" error="Потрібна згода" />
          <Checkbox label="Вимкнений" disabled />
          <Radio name="r" label="Варіант A" checked={radio === 'a'} onChange={() => setRadio('a')} />
          <Radio name="r" label="Варіант B" checked={radio === 'b'} onChange={() => setRadio('b')} />
          <Radio name="r" label="Вимкнений" disabled />
          <Toggle label="Сповіщення" checked={toggle} onChange={(e) => setToggle(e.target.checked)} />
          <Toggle label="Квадратний" shape="square" defaultChecked />
          <Toggle label="Вимкнений" disabled />
        </div>
      </Section>

      <Section title="Вибір">
        <div className={styles.stack}>
          <div className={styles.inline}>
            {['09:00', '10:00', '11:30'].map((time) => (
              <TimeSlot key={time} time={time} selected={slot === time} onSelect={setSlot} />
            ))}
            <TimeSlot time="12:00" disabled />
          </div>
          <div className={styles.inline}>
            {['Усі', 'Терапія', 'Хірургія', 'Ортодонтія'].map((name) => (
              <FilterTag key={name} active={tag === name} onClick={() => setTag(name)}>
                {name}
              </FilterTag>
            ))}
          </div>
          <Pagination page={page} total={5} onChange={setPage} />
          <PaginationDots count={4} active={dot} onChange={setDot} />
          <SegmentedToggle
            label="Період"
            value={segment}
            onChange={setSegment}
            options={[
              { value: 'day', label: 'День' },
              { value: 'week', label: 'Тиждень' },
              { value: 'month', label: 'Місяць' },
            ]}
          />
        </div>
        <div className={styles.form}>
          {[
            { value: 'consult', title: 'Консультація', description: 'Огляд і план лікування' },
            { value: 'hygiene', title: 'Професійна гігієна', description: 'Чистка та полірування' },
            { value: 'off', title: 'Недоступно', description: 'Немає вільних слотів', disabled: true },
          ].map((item) => (
            <OptionCard key={item.value} name="option" checked={option === item.value} onChange={setOption} {...item} />
          ))}
        </div>
        <div className={styles.form}>
          <Slider label="Бюджет" value={slider} onChange={setSlider} />
          <ProgressBar label="Заповнення профілю" value={slider} />
          <StepProgress steps={['Послуга', 'Лікар', 'Час', 'Контакти']} current={2} />
        </div>
      </Section>

      <Section title="Сповіщення">
        <div className={styles.form}>
          <Alert type="success">Ваш запис підтверджено. Чекаємо на вас 19 грудня о 10:00.</Alert>
          <Alert type="info">Візьміть із собою документи, що підтверджують статус УБД.</Alert>
          <Toast title="Файл успішно завантажено" text="Квитанція_19_11_2026.pdf" onClose={() => {}} />
          <Toast
            title="Статус УБД підтверджено"
            text="Персональну знижку -25% успішно активовано через Дію"
            onClose={() => {}}
          />
        </div>
      </Section>

      <Section title="Меню та навігація">
        <DropdownMenu items={serviceLinks} />
        <NavList
          label="Послуги"
          items={[
            { value: 'implant', label: 'Імплантація зубів' },
            { value: 'treatment', label: 'Лікування та реставрація' },
            { value: 'whitening', label: 'Професійне відбілювання' },
          ]}
          activeValue={service}
          onSelect={setService}
        />
        <NavList label="Кабінет" variant="cabinet" items={cabinetItems} activeValue={cabinet} onSelect={setCabinet} />
        <NavList label="Про нас" variant="cabinet" items={aboutLinks.slice(0, 3)} />
      </Section>

      <Section title="Блоки">
        <div className={styles.form}>
          <FaqItem
            question="Чи боляче ставити імплант?"
            answer="Процедура проходить під місцевою анестезією, тому під час втручання ви не відчуваєте болю."
            defaultOpen
          />
          <FaqItem question="Скільки триває лікування?" answer="Залежно від клінічної ситуації від 3 до 6 місяців." />
        </div>
        <BenefitCard
          badge="-25%"
          title="Знижка на лікування"
          description="Для військовослужбовців та ветеранів на всі види стоматологічних послуг."
        />
        <BenefitCard badge="CAD" title="2. Цифрове планування" description="Бейдж парних етапів послуги." tone="dark" />
        <QuickBooking />
        <OpeningHours />
        <Rating value={5} />
        <Rating value={3.6} />
        <div className={styles.form}>
          <Figure imageUrl="/img/services/implantation-1.webp" caption="Фото з підписом" />
          <Figure caption="Фото ще немає" />
        </div>
        <PriceTable items={prices} />
        <ReviewsPanel />
      </Section>

      <Section title="Модальне вікно запису">
        <Button onClick={() => setModal({})}>Звичайний</Button>
        <Button onClick={() => setModal({ promo: 'Первинний чек-ап за 750 грн' })}>З акцією</Button>
        <Button variant="bronze" onClick={() => setModal({ priority: true })}>
          Військовий
        </Button>
        <Button variant="secondary" onClick={() => setModal({ initialStatus: 'success' })}>
          Успіх
        </Button>
        <Button variant="ghost" onClick={() => dispatch(openBooking())}>
          Через Redux
        </Button>
      </Section>

      <Section title="CRM">
        <MetricCard label="Записів на сьогодні" value="18" badge="+3 нових з сайту" />
        <CrmDatePicker value={date} onChange={setDate} visitDates={visitDates} />
        <MedicalAlert items={['Алергія на лідокаїн', 'Використовувати безадреналінові анестетики']} />
        <DentalChart teeth={teeth} onChange={(number, state) => setTeeth((prev) => ({ ...prev, [number]: state }))} />
      </Section>

      <AppointmentModal
        open={Boolean(modal)}
        onClose={() => setModal(null)}
        {...modal}
      />
    </div>
  );
}
