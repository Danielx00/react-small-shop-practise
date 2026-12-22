import type React from 'react';
import { twMerge } from 'tailwind-merge';

type Props = {
  children: React.ReactNode;
  className?: string;
};

const StepCard = ({ children, className }: Props) => {
  return (
    <div className={twMerge('p-4 bg-bg rounded-xl border border-line md:p-5 lg:p-6', className)}>
      {children}
    </div>
  );
};
export default StepCard;
