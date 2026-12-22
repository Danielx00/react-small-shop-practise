import { lazy, Suspense, useState } from 'react';
import { useAppSelector } from '../../../store/hooks';
import { selectIsCartOpen } from '../../../store/cart/cart-slice';

const CartModalContent = lazy(() => import('./CartModalContent'));

const CartModal = () => {
  const isOpen = useAppSelector(selectIsCartOpen);
  const [hasBeenOpened, setHasBeenOpened] = useState(isOpen);

  if (isOpen && !hasBeenOpened) setHasBeenOpened(true);

  if (!hasBeenOpened) return null;

  // Stay mounted after the first open so AnimatePresence inside can play exit animations.
  return (
    <Suspense fallback={null}>
      <CartModalContent />
    </Suspense>
  );
};

export default CartModal;
