import type { ComponentProps } from 'react';

interface Props extends ComponentProps<'button'> {
  isActive?: boolean;
}

const baseClasses =
  'font-semibold text-sm rounded-[20px] py-2 px-4 cursor-pointer outline outline-1 transition duration-200 ease-out hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-active-text';
const activeItemClasses = 'bg-active-bg text-active-text outline-transparent';
const inactiveItemClasses = 'bg-surface text-content outline-field hover:bg-active-bg hover:text-active-text';

const Chip = ({ isActive = false, className, type = 'button', ...props }: Props) => {
  const classes = [baseClasses, isActive ? activeItemClasses : inactiveItemClasses, className].filter(Boolean).join(' ');

  return <button type={type} aria-pressed={isActive} className={classes} {...props} />;
};

export default Chip;
