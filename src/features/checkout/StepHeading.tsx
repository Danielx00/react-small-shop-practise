import { twMerge } from 'tailwind-merge';

type Props = {
  step?: number;
  title: string;
  className?: string;
};

const StepHeading = ({ step, title, className }: Props) => (
  <h2
    className={twMerge(
      'flex items-center text-base font-semibold text-content md:text-lg',
      className
    )}
  >
    {step && (
      <span
        aria-hidden="true"
        className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-field text-xs font-semibold text-content"
      >
        {step}
      </span>
    )}
    <span className="sr-only">Step {step}: </span>
    {title}
  </h2>
);

export default StepHeading;
