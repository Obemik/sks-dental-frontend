
import { useEffect, useState } from 'react';
import Register from '../Register/Register';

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

export default function Login({ isOpen, onClose }) {
  const [mode, setMode] = useState('login');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [smsMode, setSmsMode] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const closeOnEscape = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', closeOnEscape);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) {
      setMode('login');
      setMessage('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const switchMode = (newMode) => {
    setMode(newMode);
    setMessage('');
    setPassword('');
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setMessage('');

    if (!phone.trim()) {
      setMessage('Введіть номер телефону.');
      return;
    }

    if (!smsMode && !password.trim()) {
      setMessage('Введіть пароль.');
      return;
    }

    console.log('Вхід:', {
      phone,
      password,
      method: smsMode ? 'sms' : 'password'
    });

    setMessage('Форму заповнено. Підключення авторизації буде додано окремо.');
  };

  return (
    <div
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: 'var(--overlay)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
        overflowY: 'auto'
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-title"
        onMouseDown={(e) => e.stopPropagation()}
        style={{
          position: 'relative',
          width: '100%',
          maxWidth: 460,
          maxHeight: '92vh',
          overflowY: 'auto',
          background: '#fff',
          borderRadius: 20,
          padding: '38px 36px',
          boxShadow: '0 20px 70px rgba(0,0,0,.2)',
          boxSizing: 'border-box'
        }}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити"
          style={{
            position: 'absolute',
            right: 17,
            top: 15,
            width: 36,
            height: 36,
            border: 'none',
            borderRadius: '50%',
            background: 'var(--bg-300)',
            color: 'var(--ink)',
            fontSize: 24,
            cursor: 'pointer'
          }}
        >
          ×
        </button>

        {mode === 'register' ? (
          <Register onSwitchToLogin={() => switchMode('login')} />
        ) : (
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
              Вхід в особистий кабінет
            </h2>

            <p style={{
              color: 'var(--muted)',
              textAlign: 'center',
              fontSize: 14,
              lineHeight: 1.6,
              marginBottom: 26
            }}>
              Увійдіть, щоб керувати записами та переглядати свою медичну картку.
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

            <form onSubmit={handleLogin}>
              <div style={{ marginBottom: 18 }}>
                <label htmlFor="login-phone" style={labelStyle}>
                  Номер телефону
                </label>

                <input
                  id="login-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+38 (0__) ___-__-__"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={inputStyle}
                />
              </div>

              {!smsMode && (
                <div style={{ marginBottom: 12 }}>
                  <label htmlFor="login-password" style={labelStyle}>
                    Пароль
                  </label>

                  <div style={{ position: 'relative' }}>
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="current-password"
                      placeholder="Введіть пароль"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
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
              )}

              {!smsMode && (
                <div style={{ textAlign: 'right', marginBottom: 22 }}>
                  <button
                    type="button"
                    onClick={() => setMessage(
                      'Відновлення пароля стане доступним після підключення авторизації.'
                    )}
                    style={{
                      border: 'none',
                      background: 'transparent',
                      color: 'var(--primary-300)',
                      fontSize: 12,
                      cursor: 'pointer'
                    }}
                  >
                    Забули пароль?
                  </button>
                </div>
              )}

              <button type="submit" style={mainButtonStyle}>
                {smsMode ? 'Отримати код' : 'Увійти'}
              </button>
            </form>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              margin: '22px 0',
              color: 'var(--muted)',
              fontSize: 12
            }}>
              <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
              або
              <span style={{ flex: 1, height: 1, background: 'var(--line)' }} />
            </div>

            <button
              type="button"
              onClick={() => {
                setSmsMode(!smsMode);
                setMessage('');
                setPassword('');
              }}
              style={secondaryButtonStyle}
            >
              {smsMode ? 'Увійти за паролем' : 'Увійти за допомогою SMS'}
            </button>

            <div style={{
              textAlign: 'center',
              marginTop: 24,
              fontSize: 13,
              color: 'var(--muted)'
            }}>
              Ще не маєте акаунта?{' '}

              <button
                type="button"
                onClick={() => switchMode('register')}
                style={linkButtonStyle}
              >
                Зареєструватися
              </button>
            </div>
          </>
        )}
      </div>
    </div>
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
  height: 49,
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
  cursor: 'pointer'
};

const secondaryButtonStyle = {
  width: '100%',
  height: 49,
  border: '1px solid var(--line-field)',
  borderRadius: 9,
  background: '#fff',
  color: 'var(--primary-300)',
  fontSize: 14,
  fontWeight: 600,
  cursor: 'pointer'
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
