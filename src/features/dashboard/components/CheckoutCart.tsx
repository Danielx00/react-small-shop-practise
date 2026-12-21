import Modal from '../../../components/common/Modal/Modal';
import { useAppDispatch, useAppSelector } from '../../../store/cart/hooks';
import { toggleCart } from '../../../store/cart/cart-slice';
import { AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import CheckoutCartDetails from './CheckoutCartDetails';
const CheckoutCart = () => {
  const dispatch = useAppDispatch();
  const isCheckoutCartOpen = useAppSelector(state => state.cart.isOpen);

  const handleCloseCheckoutCart = () => {
    dispatch(toggleCart());
  };

  return (
    <AnimatePresence>
      {isCheckoutCartOpen && (
        <Modal onClose={handleCloseCheckoutCart} className="flex flex-col">
          <div className="flex justify-between items-center pb-5">
            <p className="text-xl font-medium text-content">Checkout</p>
            <button
              type="button"
              aria-label="Close checkout"
              onClick={handleCloseCheckoutCart}
              className="cursor-pointer text-content rounded-md"
            >
              <X aria-hidden="true" />
            </button>
          </div>
          <CheckoutCartDetails isCheckoutPage={false} />
        </Modal>
      )}
    </AnimatePresence>
  );
};

export default CheckoutCart;
