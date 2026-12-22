import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import type { SubmitHandler } from 'react-hook-form';
import CheckoutForm from '../../features/checkout/components/CheckoutForm';
import OrderConfirmation from '../../features/checkout/components/OrderConfirmation';
import EmptyCart from '../../features/cart/components/EmptyCart';
import type { CheckoutFormValues } from '../../schemas/Checkout/checkout-form.schema';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { clearCart, selectCartItems } from '../../store/cart/cart-slice';
import { SHOP_NAME } from '../../config/shop';

const backLinkClasses =
  'w-fit flex items-center text-sm text-subtle transition-colors hover:text-muted';

const CheckoutPage = () => {
  const dispatch = useAppDispatch();
  const hasItems = useAppSelector(selectCartItems).length > 0;
  const [confirmedEmail, setConfirmedEmail] = useState<string | null>(null);

  const handleSubmit: SubmitHandler<CheckoutFormValues> = data => {
    // TODO: send the order to the API once there is a backend.
    setConfirmedEmail(data.email);
    dispatch(clearCart());
  };

  if (confirmedEmail) return <OrderConfirmation email={confirmedEmail} />;

  if (!hasItems) {
    return (
      <section className="flex flex-1 flex-col items-center justify-center gap-6 py-10">
        <h1 className="text-2xl font-bold text-content">Checkout</h1>
        <EmptyCart />
        <Link to="/" className={backLinkClasses}>
          <ArrowLeft aria-hidden className="mr-1 h-4 w-4" />
          Back to products
        </Link>
      </section>
    );
  }

  return (
    <>
      <title>{`${SHOP_NAME} - Checkout`}</title>
      <Link to="/" className={`${backLinkClasses} mt-5 text-xs md:hidden`}>
        <ArrowLeft aria-hidden className="mr-1 w-3.75 h-3.75" />
        <span>Back to products</span>
      </Link>
      <h1 className="text-2xl font-bold text-content mb-4 mt-1 md:mt-6">Checkout</h1>
      <CheckoutForm onSubmit={handleSubmit} />
    </>
  );
};

export default CheckoutPage;
