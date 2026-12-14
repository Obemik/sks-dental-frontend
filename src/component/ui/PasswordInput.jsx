import { useState } from 'react';
import AddonInput from './AddonInput';
import Icon from './Icon';
import PasswordMeter from './PasswordMeter';
import fieldStyles from './Field.module.css';

export default function PasswordInput({ showMeter = false, value = '', disabled, ...props }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={fieldStyles.field}>
      <AddonInput
        type={visible ? 'text' : 'password'}
        autoComplete="current-password"
        value={value}
        disabled={disabled}
        end={
          <button
            type="button"
            className={fieldStyles.addon}
            aria-label={visible ? 'Приховати пароль' : 'Показати пароль'}
            aria-pressed={visible}
            disabled={disabled}
            onClick={() => setVisible((current) => !current)}
          >
            <Icon name={visible ? 'eye-off' : 'eye'} size={24} />
          </button>
        }
        {...props}
      />
      {showMeter && value && <PasswordMeter password={value} />}
    </div>
  );
}
