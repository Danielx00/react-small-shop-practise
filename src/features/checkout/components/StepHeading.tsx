import { twMerge } from 'tailwind-merge';

type Props = {
  step?: number;
  title: string;
  className?: string;
  id?: string;
};

const StepHeading = ({ step, title, className, id }: Props) => (
  <h2
    id={id}
    className={twMerge(
      'flex items-center text-base font-semibold text-content md:text-lg',
      className
    )}
  >
    {step != null && (
      <>
        <span
          aria-hidden="true"
          className="mr-2 flex h-6 w-6 items-center justify-center rounded-full bg-line text-xs font-semibold text-content"
        >
          {step}
        </span>
        <span className="sr-only">Step {step}: </span>
      </>
    )}
    {title}
  </h2>
);

export default StepHeading;
