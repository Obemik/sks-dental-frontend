import { useCallback, useRef, useState } from 'react';
import useDismiss from '../../hooks/useDismiss';
import Field, { useFieldIds } from './Field';
import Icon from './Icon';
import fieldStyles from './Field.module.css';
import styles from './Select.module.css';

export default function Select({
  label,
  options,
  value,
  onChange,
  placeholder = 'Оберіть варіант',
  error,
  hint,
  disabled = false,
  tone,
  className = '',
  id,
  name,
}) {
  const { controlId, errorId, hintId } = useFieldIds(id);
  const listId = `${controlId}-list`;
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);

  const selectedIndex = options.findIndex((option) => option.value === value);
  const selected = options[selectedIndex];

  const close = useCallback((reason) => {
    setOpen(false);
    if (reason === 'escape') triggerRef.current?.focus();
  }, []);
  useDismiss(rootRef, open, close);

  const scrollIntoView = (index) => {
    listRef.current?.children[index]?.scrollIntoView({ block: 'nearest' });
  };

  const openList = (index = selectedIndex >= 0 ? selectedIndex : 0) => {
    if (disabled || options.length === 0) return;
    setOpen(true);
    setActiveIndex(index);
    requestAnimationFrame(() => scrollIntoView(index));
  };

  const choose = (index) => {
    const option = options[index];
    if (!option || option.disabled) return;
    onChange?.(option.value, option);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const move = (step) => {
    if (options.length === 0) return;
    let next = activeIndex;
    for (let i = 0; i < options.length; i += 1) {
      next = (next + step + options.length) % options.length;
      if (!options[next].disabled) break;
    }
    setActiveIndex(next);
    scrollIntoView(next);
  };

  const handleKeyDown = (event) => {
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        move(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        move(-1);
        break;
      case 'Home':
        event.preventDefault();
        setActiveIndex(0);
        scrollIntoView(0);
        break;
      case 'End':
        event.preventDefault();
        setActiveIndex(options.length - 1);
        scrollIntoView(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        choose(activeIndex);
        break;
      case 'Tab':
        setOpen(false);
        break;
      default:
    }
  };

  const triggerClasses = [
    fieldStyles.control,
    styles.trigger,
    error && fieldStyles.invalid,
    disabled && fieldStyles.disabled,
    open && styles.open,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Field
      label={label}
      htmlFor={controlId}
      error={error}
      errorId={errorId}
      hint={hint}
      hintId={hintId}
      tone={tone}
      className={className}
    >
      <div className={styles.root} ref={rootRef}>
        <button
          ref={triggerRef}
          id={controlId}
          type="button"
          role="combobox"
          className={triggerClasses}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          aria-activedescendant={open && activeIndex >= 0 ? `${controlId}-opt-${activeIndex}` : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          disabled={disabled}
          onClick={() => (open ? setOpen(false) : openList())}
          onKeyDown={handleKeyDown}
        >
          <span className={selected ? styles.value : styles.placeholder}>
            {selected ? selected.label : placeholder}
          </span>
          <Icon name="chevron-down" size={20} className={styles.chevron} />
        </button>
        {name && <input type="hidden" name={name} value={value ?? ''} />}

        {open && (
          <ul id={listId} ref={listRef} className={styles.list} role="listbox" aria-label={label}>
            {options.map((option, index) => (
              <li
                key={option.value}
                id={`${controlId}-opt-${index}`}
                role="option"
                aria-selected={index === selectedIndex}
                aria-disabled={option.disabled || undefined}
                className={[
                  styles.option,
                  index === activeIndex && styles.active,
                  index === selectedIndex && styles.selected,
                ]
                  .filter(Boolean)
                  .join(' ')}
                onPointerEnter={() => setActiveIndex(index)}
                onClick={() => choose(index)}
              >
                {option.label}
              </li>
            ))}
          </ul>
        )}
      </div>
    </Field>
  );
}
