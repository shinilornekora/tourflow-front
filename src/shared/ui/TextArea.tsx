import { forwardRef, useId, type TextareaHTMLAttributes } from 'react';
import { FieldError } from './FieldError';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, error, ...rest },
  ref,
) {
  const id = useId();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <textarea
        ref={ref}
        id={id}
        className="neu-input"
        aria-invalid={Boolean(error) || undefined}
        {...rest}
      />
      <FieldError message={error} />
    </div>
  );
});
