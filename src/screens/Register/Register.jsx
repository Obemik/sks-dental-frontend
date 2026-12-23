
import { useState } from 'react';

function Tooth() {
  return (
    <svg viewBox="0 0 40 40" width="38" height="38">
      <path
        d="M10 8C5 12 9 23 12 30C14 35 17 35 18 29L20 21L22 29C23 35 26 35 28 30C31 23 35 12 30 8C27 5 23 7 20 9C17 7 13 5 10 8Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
}

export default function Register({ onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [marketing, setMarketing] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage('');

    if (!name.trim() || !phone.trim() || !password.trim()) {
      setMessage("Заповніть усі обов'язкові поля.");
      return;
    }

    if (password.length < 8) {
      setMessage('Пароль повинен містити мінімум 8 символів.');
      return;
    }

    console.log('Реєстрація:', {
      name,
      phone,
      password,
      marketing
    });

    setMessage('Дані заповнено. Підключення справжньої реєстрації буде додано пізніше.');
  };

  return (
    <>
      <div style={{
        width: 64,
        height: 64,
        borderRadius: '50%',
        background: 'var(--primary-100)',
        color: 'var(--primary-300)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 18px'
      }}>
        <Tooth />
      </div>

      <h2 id="auth-title" style={{
        fontFamily: 'var(--font-heading)',
        fontSize: 25,
        fontWeight: 700,
        color: 'var(--ink)',
        textAlign: 'center',
        margin: '0 0 10px'
      }}>
        Реєстрація пацієнта
      </h2>

      <p style={{
        color: 'var(--muted)',
        textAlign: 'center',
        fontSize: 14,
        lineHeight: 1.6,
        marginBottom: 25
      }}>
        Створіть особистий кабінет для швидкого запису
        та доступу до медичної картки.
      </p>

      {message && (
        <div style={{
          padding: 12,
          borderRadius: 8,
          background: 'var(--primary-100)',
          color: 'var(--primary-400)',
          fontSize: 13,
          marginBottom: 16
        }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 17 }}>
          <label htmlFor="register-name" style={labelStyle}>
            Ім'я та прізвище *
          </label>

          <input
            id="register-name"
            type="text"
            placeholder="Олена Бондар"
            value={name}
            onChange={(e) => setName(e.target.value)}
            autoComplete="name"
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: 17 }}>
          <label htmlFor="register-phone" style={labelStyle}>
            Номер телефону *
          </label>

          <input
            id="register-phone"
            type="tel"
            placeholder="+38 (0__) ___-__-__"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            autoComplete="tel"
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: 17 }}>
          <label htmlFor="register-password" style={labelStyle}>
            Придумайте пароль *
          </label>

          <div style={{ position: 'relative' }}>
            <input
              id="register-password"
              type={showPassword ? 'text' : 'password'}
              placeholder="Мінімум 8 символів"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
              style={{ ...inputStyle, paddingRight: 85 }}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={showButtonStyle}
            >
              {showPassword ? 'Сховати' : 'Показати'}
            </button>
          </div>
        </div>

        <label style={{
          display: 'flex',
          gap: 10,
          fontSize: 12,
          lineHeight: 1.5,
          color: 'var(--muted)',
          marginBottom: 15,
          cursor: 'pointer'
        }}>
          <input
            type="checkbox"
            checked={marketing}
            onChange={(e) => setMarketing(e.target.checked)}
          />

          Я бажаю отримувати повідомлення та спеціальні пропозиції від клініки.
        </label>

        <p style={{
          fontSize: 11,
          lineHeight: 1.6,
          color: 'var(--muted)',
          marginBottom: 10
        }}>
          Реєструючись, ви погоджуєтесь з{' '}
          <a href="/privacy" style={{ color: 'var(--primary-300)' }}>
            Політикою конфіденційності
          </a>{' '}
          та обробкою персональних даних.
        </p>

        <button type="submit" style={mainButtonStyle}>
          Створити кабінет
        </button>
      </form>

      <div style={{
        textAlign: 'center',
        marginTop: 22,
        fontSize: 13,
        color: 'var(--muted)'
      }}>
        Вже зареєстровані?{' '}

        <button
          type="button"
          onClick={onSwitchToLogin}
          style={linkButtonStyle}
        >
          Увійти
        </button>
      </div>
    </>
  );
}

const labelStyle = {
  display: 'block',
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--ink)',
  marginBottom: 8
};

const inputStyle = {
  width: '100%',
  height: 48,
  border: '1px solid var(--line-field)',
  borderRadius: 9,
  padding: '0 14px',
  fontSize: 14,
  background: '#fff',
  color: 'var(--ink)',
  boxSizing: 'border-box'
};

const mainButtonStyle = {
  width: '100%',
  height: 50,
  border: 'none',
  borderRadius: 9,
  background: 'var(--primary-300)',
  color: '#fff',
  fontSize: 15,
  fontWeight: 600,
  cursor: 'pointer',
  marginTop: 12
};

const linkButtonStyle = {
  border: 'none',
  background: 'transparent',
  color: 'var(--primary-300)',
  fontWeight: 700,
  cursor: 'pointer',
  fontSize: 13
};

const showButtonStyle = {
  position: 'absolute',
  right: 12,
  top: '50%',
  transform: 'translateY(-50%)',
  border: 'none',
  background: 'transparent',
  color: 'var(--primary-300)',
  fontSize: 12,
  fontWeight: 600,
  cursor: 'pointer'
};
