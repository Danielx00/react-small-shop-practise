import { useEffect, useRef } from 'react';
import { Link } from 'react-router';
import { ArrowLeft, CircleCheck } from 'lucide-react';

interface Props {
  email: string;
}

const OrderConfirmation = ({ email }: Props) => {
  const headingRef = useRef<HTMLHeadingElement>(null);

  //move focus to this element after sending form
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  return (
    <section className="flex flex-1 items-center justify-center py-10">
      <div className="flex w-full max-w-md flex-col items-center rounded-2xl border border-line bg-surface p-8 text-center shadow-sm">
        <CircleCheck aria-hidden className="mb-4 size-12 text-ok-text" />
        <h1
          ref={headingRef}
          tabIndex={-1}
          className="mb-2 text-2xl font-bold text-content focus:outline-none"
        >
          Thank you for your order!
        </h1>
        <p className="mb-6 text-sm text-muted">
          A confirmation will be sent to <span className="font-semibold">{email}</span>.
        </p>
        <Link
          to="/"
          className="w-fit flex items-center text-sm text-subtle transition-colors hover:text-muted"
        >
          <ArrowLeft aria-hidden className="mr-1 h-4 w-4" />
          Continue shopping
        </Link>
      </div>
    </section>
  );
};

export default OrderConfirmation;
