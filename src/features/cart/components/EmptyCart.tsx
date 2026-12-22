import { twMerge } from 'tailwind-merge';

const EmptyCart = ({ className }: { className?: string }) => (
  <p className={twMerge('text-sm font-medium text-content text-center', className)}>
    You have no items in your shopping bag
  </p>
);

export default EmptyCart;
