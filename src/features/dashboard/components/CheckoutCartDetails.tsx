import { useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../../../store/cart/hooks';
import { Minus, Plus } from 'lucide-react';
import { formatPrice } from '../../../utils/formatPrice';
import {
  increaseItemQuantity,
  decreaseItemQuantity,
  selectCartTotal,
  toggleCart,
} from '../../../store/cart/cart-slice';
import type { CartItem } from '../../../types/Cart/cart.types';
import Button from '../../../components/common/Button/Button';

interface Props {
  isCheckoutPage?: boolean;
  additionalCosts?: number;
}

const iconButtonClasses =
  'cursor-pointer border rounded-md p-0.5 active:scale-105 hover:bg-active-bg';

const CheckoutCartDetails = ({ isCheckoutPage = false, additionalCosts }: Props) => {
  const cart = useAppSelector(state => state.cart);
  const totalPrice = useAppSelector(selectCartTotal);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const totalLabel = isCheckoutPage ? 'Total' : 'Subtotal';
  const listHeightClass = isCheckoutPage ? '' : 'sm:h-70';
  const grandTotal = totalPrice + (additionalCosts ?? 0);

  const handleAddItemQuantity = (id: number) => {
    dispatch(increaseItemQuantity(id));
  };

  const handleDecreaseItemQuantity = (id: number) => {
    dispatch(decreaseItemQuantity(id));
  };

  const handleKeepShopping = () => {
    dispatch(toggleCart());
  };

  const handleContinueToCheckout = () => {
    dispatch(toggleCart());
    navigate('/checkout');
  };

  const renderQuantityControls = (item: CartItem) =>
    isCheckoutPage ? null : (
      <div className="flex items-center gap-3 text-content mt-2">
        <button
          type="button"
          aria-label={`Decrease quantity of ${item.name}`}
          className={iconButtonClasses}
          onClick={() => handleDecreaseItemQuantity(item.id)}
        >
          <Minus />
        </button>
        <span>{item.quantity}</span>
        <button
          type="button"
          aria-label={`Increase quantity of ${item.name}`}
          className={iconButtonClasses}
          onClick={() => handleAddItemQuantity(item.id)}
        >
          <Plus />
        </button>
      </div>
    );

  const cartActions = isCheckoutPage ? null : (
    <>
      <p className="text-xs text-subtle px-2">Delivery and payment are chosen in the next step</p>
      <div className="mt-auto">
        <Button className="w-full mt-4 block" onClick={handleContinueToCheckout}>
          Continue to checkout
        </Button>
        <Button variant="secondary" className="w-full mt-4 block" onClick={handleKeepShopping}>
          Keep shopping
        </Button>
      </div>
    </>
  );

  const deliveryBlock = isCheckoutPage ? (
    <div className="flex items-center justify-between px-2 mt-2">
      <p className="text-sm text-subtle">Delivery</p>
      <span className="text-sm text-content">
        {formatPrice(additionalCosts ?? 0, cart.currency)}
      </span>
    </div>
  ) : null;

  if (!cart.items.length) {
    return (
      <p className="text-sm font-medium text-content mt-10 text-center">
        You have no items in your shopping bag
      </p>
    );
  }

  return (
    <>
      <ul
        aria-label="Checkout cart items"
        className={`flex-1 min-h-0 overflow-auto sm:flex-none scrollbar-gutter-stable scrollbar-thumb-subtle ${listHeightClass}`}
      >
        {cart.items.map(item => (
          <li key={item.id} className="pr-1 flex items-center">
            <img alt={item.name} src={item.image} className="w-12 h-12 object-contain" />
            <div className="flex justify-between items-center gap-10 flex-1">
              <div className="p-4">
                <p className="text-sm text-content font-medium">{item.name}</p>
                {renderQuantityControls(item)}
              </div>
              <p className="text-sm text-content font-bold">
                {formatPrice(item.totalPrice, cart.currency)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <div className="border text-line mt-4"></div>
      {deliveryBlock}
      <div className="flex justify-between mt-3 px-2">
        <p className="text-content text-lg font-bold">{totalLabel}</p>
        <p className="text-content text-lg font-bold">{formatPrice(grandTotal, cart.currency)}</p>
      </div>
      {cartActions}
    </>
  );
};

export default CheckoutCartDetails;
