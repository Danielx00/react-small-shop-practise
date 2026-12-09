import Modal from '../../../components/common/Modal/Modal';
import { useAppDispatch, useAppSelector } from '../../../store/cart/hooks';
import { toggleCart } from '../../../store/cart/cart-slice';
import { AnimatePresence } from 'framer-motion';
const CheckoutCart = () => {
  const dispatch = useAppDispatch();
  const isCheckoutCartOpen = useAppSelector(state => state.cart.isOpen);

  const handleCloseCheckoutCart = () => {
    dispatch(toggleCart());
  };

  return (
    <AnimatePresence>
      {isCheckoutCartOpen && <Modal onClose={handleCloseCheckoutCart}>...</Modal>}
    </AnimatePresence>
  );
};

export default CheckoutCart;
