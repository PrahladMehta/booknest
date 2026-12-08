import { useState } from 'react';
import Icon from './Icon';

function describedBy(id, error, hint) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

function FieldMessage({ id, error, hint }) {
  if (error) {
    return (
      <p className="field__error" id={`${id}-error`}>
        {error}
      </p>
    );
  }
  if (hint) {
    return (
      <p className="field__hint" id={`${id}-hint`}>
        {hint}
      </p>
    );
  }
  return null;
}

export function TextField({ id, label, error, hint, className = '', ...inputProps }) {
  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`}>
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={describedBy(id, error, hint)} {...inputProps} />
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}

export function PasswordField({ id, label, error, hint, className = '', ...inputProps }) {
  const [visible, setVisible] = useState(false);

  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`}>
      <label htmlFor={id}>{label}</label>
      <div className="field__password">
        <input
          id={id}
          name={id}
          type={visible ? 'text' : 'password'}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy(id, error, hint)}
          {...inputProps}
        />
        <button
          type="button"
          className="field__toggle"
          onClick={() => setVisible((value) => !value)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          <Icon name={visible ? 'eyeOff' : 'eye'} size={18} />
        </button>
      </div>
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}

export function SelectField({ id, label, error, hint, options, placeholder, className = '', ...selectProps }) {
  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`}>
      <label htmlFor={id}>{label}</label>
      <select id={id} name={id} aria-invalid={Boolean(error)} aria-describedby={describedBy(id, error, hint)} {...selectProps}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <FieldMessage id={id} error={error} hint={hint} />
    </div>
  );
}
