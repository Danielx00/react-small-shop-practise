import { useAppSelector, useAppDispatch } from '../../../store/cart/hooks';
import { Minus, Plus } from 'lucide-react';
import { formatPrice } from '../../../utils/formatPrice';
import { increaseItemQuantity, decreaseItemQuantity } from '../../../store/cart/cart-slice';
import type { CartItem } from '../../../types/Cart/cart.types';
import Button from '../../../components/common/Button/Button';

const iconClasses = 'cursor-pointer border rounded-md p-0.5 active:scale-105 hover:bg-active';
const CheckoutCartDetails = () => {
  const cart = useAppSelector(state => state.cart);
  const dispatch = useAppDispatch();

  let content: React.ReactNode | null = null;
  const totalPrice = cart.items.reduce((sum, item) => sum + item.totalPrice, 0);

  const handleAddItemQuantity = (item: CartItem) => {
    dispatch(increaseItemQuantity(item));
  };

  const handleDecreaseItemQuantity = (item: CartItem) => {
    dispatch(decreaseItemQuantity(item));
  };

  if (cart.items.length > 0) {
    content = (
      <>
        <ul
          aria-label="Checkout cart items"
          className="flex-1 min-h-0 overflow-auto sm:flex-none sm:h-70 scrollbar-gutter-stable scrollbar-thumb-subtle"
        >
          {' '}
          {cart.items.map(item => (
            <li key={item.id} className="pr-1 flex items-center">
              <img alt={item.name} src={item.image} className="w-12 h-12 object-contain" />
              <div className="flex justify-between items-center gap-10 flex-1">
                <div className="p-4">
                  <p className="text-sm text-content font-medium">{item.name}</p>
                  <div className="flex items-center gap-3 text-content mt-2">
                    <Minus
                      className={iconClasses}
                      onClick={() => handleDecreaseItemQuantity(item)}
                    />
                    <span>{item.quantity}</span>
                    <Plus className={iconClasses} onClick={() => handleAddItemQuantity(item)} />
                  </div>
                </div>
                <p className="text-sm text-content font-bold">
                  {formatPrice(item.totalPrice, cart.currency)}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <div className="border text-line mt-4"></div>
        <div className="flex justify-between mt-3 px-2">
          <p className="text-content text-lg font-bold">Subtotal</p>
          <p className="text-content text-lg font-bold">{formatPrice(totalPrice, cart.currency)}</p>
        </div>
        <p className="text-xs text-subtle px-2">
          Delivery and payyment are chosen in the next step
        </p>
        <div className="mt-auto">
          <Button className="w-full mt-4 block">Continue to checkout</Button>
          <Button variant="secondary" className="w-full mt-4 block">
            Keep shopping
          </Button>
        </div>
      </>
    );
  }
  if (!cart.items.length) {
    content = (
      <p className="text-sm font-medium text-content mt-10 text-center">
        You have no items in your shopping bag
      </p>
    );
  }

  return content;
};

export default CheckoutCartDetails;
