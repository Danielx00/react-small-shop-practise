import type { SubmitHandler } from 'react-hook-form';
import CheckoutForm from '../../features/checkout/CheckoutForm';
import type { CheckoutFormValues } from '../../schemas/Checkout/checkout-form.schema';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
const CheckoutPage = () => {
  const handleSubmit: SubmitHandler<CheckoutFormValues> = data => {
    console.log(data);
  };

  return (
    <>
      <Link
        to="/"
        className="mt-5 w-fit flex items-center text-xs text-subtle transition-colors hover:text-muted md:hidden"
      >
        <ArrowLeft className="mr-1 w-3.75 h-3.75" />
        <span>Back to products</span>
      </Link>
      <h1 className="text-2xl font-bold text-content mb-4 mt-1 md:mt-6">Checkout</h1>
      <CheckoutForm onSubmit={handleSubmit} />
    </>
  );
};

export default CheckoutPage;
