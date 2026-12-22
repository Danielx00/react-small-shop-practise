import type { ComponentProps } from 'react';
import { twMerge } from 'tailwind-merge';

interface Props extends ComponentProps<'button'> {
  isActive?: boolean;
}

const baseClasses =
  'font-semibold text-sm rounded-[20px] py-2 px-4 cursor-pointer outline outline-1 transition duration-200 ease-out motion-safe:hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-active-text';
const activeItemClasses = 'bg-active-bg text-active-text outline-transparent';
const inactiveItemClasses =
  'bg-surface text-content outline-field hover:bg-active-bg hover:text-active-text';

const Chip = ({ isActive = false, className, type = 'button', ...props }: Props) => (
  <button
    {...props}
    type={type}
    aria-pressed={isActive}
    className={twMerge(baseClasses, isActive ? activeItemClasses : inactiveItemClasses, className)}
  />
);

export default Chip;
