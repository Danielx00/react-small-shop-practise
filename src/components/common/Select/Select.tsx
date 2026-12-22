import { useId } from 'react';
import type { ComponentProps } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export type SelectItem = {
  value: string | number;
  label: string;
  disabled?: boolean;
};

type Props<T extends SelectOption> = Omit<ComponentProps<'select'>, 'children'> & {
  items: readonly T[];
  label: string;
  wrapperClassName?: string;
};

export type SelectOption = string | SelectItem;

const baseClasses =
  'w-full appearance-none rounded-lg border border-field bg-field-bg px-4 py-3 pr-10 text-content transition-[border-color,box-shadow] duration-200 ease-out hover:border-muted focus:outline-none focus-visible:border-accent-line focus-visible:ring-1 focus-visible:ring-accent-line disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:border-field';

const Select = <T extends SelectOption>({
  label,
  id,
  className,
  wrapperClassName,
  required,
  items,
  ...props
}: Props<T>) => {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className={twMerge('flex flex-col gap-2', wrapperClassName)}>
      <label htmlFor={selectId} className="font-medium text-content text-sm">
        {label}
        {required && (
          <span aria-hidden="true" className="ml-0.5 text-danger">
            *
          </span>
        )}
      </label>

      <div className="group relative">
        <select
          {...props}
          id={selectId}
          required={required}
          className={twMerge(baseClasses, className)}
        >
          {items.map(item => {
            const { value, label, disabled } =
              typeof item === 'string' ? { value: item, label: item } : item;

            return (
              <option key={value} value={value} disabled={disabled}>
                {label}
              </option>
            );
          })}
        </select>

        <ChevronDown className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-subtle group-focus-within:hidden" />
        <ChevronUp className="pointer-events-none absolute top-1/2 right-3 hidden size-5 -translate-y-1/2 text-subtle group-focus-within:block" />
      </div>
    </div>
  );
};

export default Select;
