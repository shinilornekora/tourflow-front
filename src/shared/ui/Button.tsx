import type { ButtonHTMLAttributes } from 'react';

type Variant = 'default' | 'primary' | 'danger';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  small?: boolean;
}

export function Button({
  variant = 'default',
  small,
  className = '',
  type = 'button',
  ...rest
}: ButtonProps) {
  const cls = ['neu-btn', variant !== 'default' && variant, small && 'small', className]
    .filter(Boolean)
    .join(' ');
  return <button type={type} className={cls} {...rest} />;
}
