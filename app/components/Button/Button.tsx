import type { ComponentPropsWithoutRef } from 'react';

import './Button.scss';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'chip';

interface ButtonProps extends ComponentPropsWithoutRef<'button'> {
  variant?: ButtonVariant;
  loading?: boolean;
  active?: boolean;
}

export function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  disabled = false,
  loading = false,
  active,
  ...props
}: ButtonProps) {
  const buttonClassName = [
    'button',
    `button--${variant}`,
    active && 'button--active',
    loading && 'button--loading',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      {...props}
      type={type}
      className={buttonClassName}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      aria-pressed={active ?? props['aria-pressed']}
    >
      {loading && (
        <span
          className="button__spinner"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  );
}