// forwardRef нужен, чтобы react-hook-form мог передать ref через register().
import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import { FieldError } from './FieldError';

export interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  { label, error, ...rest },
  ref,
) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input ref={ref} id={id} className="neu-input" aria-invalid={Boolean(error) || undefined} {...rest} />
      <FieldError message={error} />
    </div>
  );
});
