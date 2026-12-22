import { useId } from 'react';
import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

type Props = Omit<ComponentProps<'input'>, 'type' | 'children'> & {
  label: string;
  description?: string;
  price?: string;
  wrapperClassName?: string;
};

const RadioCard = ({
  label,
  description,
  price,
  id,
  className,
  wrapperClassName,
  ...props
}: Props) => {
  const generatedId = useId();
  const radioId = id ?? generatedId;

  return (
    <label
      htmlFor={radioId}
      className={twMerge(
        'flex cursor-pointer items-center gap-4 rounded-lg border border-field bg-field-bg px-4 py-3 transition-[border-color,box-shadow] duration-200 ease-out hover:border-muted has-checked:border-accent-line has-checked:bg-accent-line/5 has-checked:ring-1 has-checked:ring-accent-line has-focus-visible:border-accent-line has-focus-visible:ring-1 has-focus-visible:ring-accent-line has-disabled:cursor-not-allowed has-disabled:opacity-60 has-disabled:hover:border-field',
        wrapperClassName
      )}
    >
      <input
        {...props}
        id={radioId}
        type="radio"
        className={twMerge(
          'size-6 shrink-0 cursor-[inherit] appearance-none rounded-full border-2 border-subtle bg-field-bg transition-[border-color,box-shadow] duration-200 ease-out focus:outline-none checked:border-accent-line checked:shadow-[inset_0_0_0_4px_var(--color-field-bg,white)] checked:bg-accent-line',
          className
        )}
      />

      <span className="flex min-w-0 flex-1 flex-col">
        <span className="font-semibold text-sm text-content">{label}</span>
        {description && <span className="text-xs text-subtle">{description}</span>}
      </span>

      {price && <span className="font-semibold text-content text-sm">{price}</span>}
    </label>
  );
};

export default RadioCard;
