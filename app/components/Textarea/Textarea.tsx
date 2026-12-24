import type { ComponentPropsWithoutRef } from 'react';

import './Textarea.scss';

interface TextareaProps
  extends Omit<ComponentPropsWithoutRef<'textarea'>, 'onChange' | 'value'> {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

export function Textarea({
  label,
  value,
  onChange,
  className = '',
  rows = 3,
  ...props
}: TextareaProps) {
  return (
    <label className={`textarea ${className}`.trim()}>
      <span className="textarea__label">{label}</span>

      <textarea
        {...props}
        className="textarea__field"
        rows={rows}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
}