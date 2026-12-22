import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

type Variant = 'primary' | 'secondary';

type Props = ComponentProps<'button'> & {
  variant?: Variant;
};

const baseClasses =
  'text-sm font-semibold p-3 rounded-lg cursor-pointer transition duration-200 enabled:hover:bg-active-bg enabled:hover:text-active-text disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-line';

const variantClasses: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent',
  secondary: 'bg-surface text-content border border-line',
};

const Button = ({ type = 'button', variant = 'primary', className, ...props }: Props) => (
  <button
    {...props}
    type={type}
    className={twMerge(baseClasses, variantClasses[variant], className)}
  />
);

export default Button;
