import type { ComponentPropsWithoutRef } from 'react';

import './Input.scss';

interface InputProps
  extends Omit<ComponentPropsWithoutRef<'input'>, 'onChange' | 'value'> {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function Input({
  label,
  value,
  onChange,
  type = 'text',
  className = '',
  ...props
}: InputProps) {
  return (
    <label className={`input ${className}`.trim()}>
      <span className="input__label">{label}</span>

      <input
        {...props}
        className="input__field"
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}