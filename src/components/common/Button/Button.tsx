import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

type Props = ComponentProps<'button'>;

const baseClasses =
  'text-sm font-semibold text-title-button bg-accent p-3 rounded-lg cursor-pointer transition duration-200 enabled:hover:bg-active-bg enabled:hover:text-active disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2';

const Button = ({ type = 'button', className, ...props }: Props) => (
  <button {...props} type={type} className={twMerge(baseClasses, className)} />
);

export default Button;
