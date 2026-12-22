import { useId, useRef } from 'react';
import { useNavigate } from 'react-router';
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import { X } from 'lucide-react';
import Modal from '../../../components/common/Modal/Modal';
import Button from '../../../components/common/Button/Button';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  closeCart,
  selectCartItems,
  selectCartTotal,
  selectIsCartOpen,
} from '../../../store/cart/cart-slice';
import { formatPrice } from '../../../utils/formatPrice';
import CartItemsList from './CartItemsList';
import EmptyCart from './EmptyCart';

const CartModalContent = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const isOpen = useAppSelector(selectIsCartOpen);
  const hasItems = useAppSelector(selectCartItems).length > 0;
  const subtotal = useAppSelector(selectCartTotal);
  const titleId = useId();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const handleClose = () => {
    dispatch(closeCart());
  };

  const handleContinueToCheckout = () => {
    dispatch(closeCart());
    void navigate('/checkout');
  };

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {isOpen && (
            <Modal onClose={handleClose} labelledBy={titleId} className="flex flex-col">
              <div className="flex justify-between items-center pb-5">
                <h2 id={titleId} className="text-xl font-medium text-content">
                  Your cart
                </h2>
                <button
                  ref={closeButtonRef}
                  type="button"
                  aria-label="Close cart"
                  onClick={handleClose}
                  className="cursor-pointer text-content rounded-md"
                >
                  <X aria-hidden />
                </button>
              </div>

              {hasItems ? (
                <>
                  <CartItemsList
                    editable
                    onEmpty={() => closeButtonRef.current?.focus()}
                    className="flex-1 min-h-0 sm:flex-none sm:h-70"
                  />
                  <hr className="border-line mt-4" />
                  <div className="flex justify-between mt-3 px-2">
                    <p className="text-content text-lg font-bold">Subtotal</p>
                    <p className="text-content text-lg font-bold">{formatPrice(subtotal)}</p>
                  </div>
                  <p className="text-xs text-subtle px-2">
                    Delivery and payment are chosen in the next step
                  </p>
                  <div className="mt-auto">
                    <Button className="w-full mt-4 block" onClick={handleContinueToCheckout}>
                      Continue to checkout
                    </Button>
                    <Button variant="secondary" className="w-full mt-4 block" onClick={handleClose}>
                      Keep shopping
                    </Button>
                  </div>
                </>
              ) : (
                <EmptyCart className="mt-10" />
              )}
            </Modal>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
};

export default CartModalContent;
