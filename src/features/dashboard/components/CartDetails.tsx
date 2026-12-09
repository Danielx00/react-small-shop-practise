import Button from '../../../components/common/Button/Button';
import { useAppSelector, useAppDispatch } from '../../../store/cart/hooks';
import { formatPrice } from '../../../utils/formatPrice';
import { toggleCart } from '../../../store/cart/cart-slice';

const CartDetails = () => {
  const dispatch = useAppDispatch();
  let content: React.ReactNode | null = null;
  const items = useAppSelector(state => state.cart.items);
  const totalPrice = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const shopCurrency = useAppSelector(state => state.cart.currency);

  const handleOpenCheckoutCart = () => {
    dispatch(toggleCart());
  };

  if (items.length > 0) {
    content = (
      <>
        <ul
          aria-label="Shopping cart list"
          className="max-h-60 overflow-x-auto scrollbar-thumb-subtle"
        >
          {items?.map(item => (
            <li className="mb-2 last:mb-3 pr-1" key={item.id}>
              <span className="flex items-center justify-between gap-4">
                <span className="text-muted text-sm line-clamp-1 ">
                  {' '}
                  <span className="text-xs font-bold text-subtle pr-2">{item.quantity}x</span>
                  {item.name}
                </span>
                <span className="text-content font-semibold text-sm">
                  {formatPrice(item.totalPrice, shopCurrency)}
                </span>
              </span>
            </li>
          ))}
        </ul>
        <div className="border-b border-line mb-3"></div>
        <div className="flex items-center justify-between">
          <span className="text-content text-xl font-bold">Total</span>
          <span className="text-content text-xl font-bold">
            {formatPrice(totalPrice, shopCurrency)}
          </span>
        </div>
        <Button onClick={handleOpenCheckoutCart} className="w-full mt-3">
          Checkout
        </Button>
      </>
    );
  }
  if (!items.length) {
    content = (
      <p className="text-xs font-semibold text-center">You have no items in your shopping bag</p>
    );
  }
  return content;
};

export default CartDetails;
