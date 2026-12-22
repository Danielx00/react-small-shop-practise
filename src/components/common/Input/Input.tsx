import { useId } from 'react';
import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

type Props = Omit<ComponentProps<'input'>, 'aria-invalid'> & {
  label: string;
  error?: string;
  wrapperClassName?: string;
};

const autofillClasses =
  '[&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_var(--input-bg)] [&:-webkit-autofill]:[-webkit-text-fill-color:var(--text)] [&:-webkit-autofill]:caret-content';

const baseClasses =
  'w-full rounded-lg border border-field bg-field-bg px-4 py-3 text-content placeholder:text-subtle transition-[border-color,box-shadow] duration-200 ease-out hover:border-muted focus:outline-none focus-visible:border-accent-line focus-visible:ring-1 focus-visible:ring-accent-line disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-field';

const Input = ({
  type = 'text',
  label,
  error,
  id,
  className,
  wrapperClassName,
  required,
  'aria-describedby': ariaDescribedBy,
  ...props
}: Props) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = `${inputId}-error`;

  const describedBy = [ariaDescribedBy, error && errorId].filter(Boolean).join(' ') || undefined;

  return (
    <div className={twMerge('flex flex-col gap-2', wrapperClassName)}>
      <label htmlFor={inputId} className="font-medium text-content text-sm">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-danger">
            *
          </span>
        )}
      </label>

      <input
        {...props}
        id={inputId}
        type={type}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={twMerge(
          baseClasses,
          autofillClasses,
          error &&
            'border-danger hover:border-danger focus-visible:border-danger focus-visible:ring-danger',
          className
        )}
      />

      {error && (
        <p id={errorId} className="text-danger text-xs font-medium">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;
