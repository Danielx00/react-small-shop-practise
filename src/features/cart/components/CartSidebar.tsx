import { useNavigate } from 'react-router';
import Button from '../../../components/common/Button/Button';
import { useAppSelector } from '../../../store/hooks';
import { selectCartItems, selectCartTotal } from '../../../store/cart/cart-slice';
import { formatPrice } from '../../../utils/formatPrice';
import { lineTotal } from '../../../utils/money';
import EmptyCart from './EmptyCart';

const CartSidebar = () => {
  const navigate = useNavigate();
  const items = useAppSelector(selectCartItems);
  const totalPrice = useAppSelector(selectCartTotal);

  if (items.length === 0) {
    return <EmptyCart className="text-xs font-semibold" />;
  }

  return (
    <>
      <ul aria-label="Shopping cart list" className="overflow-y-auto scrollbar-thumb-subtle">
        {items.map(item => (
          <li className="mb-2 last:mb-3 pr-1" key={item.id}>
            <span className="flex items-center justify-between gap-4">
              <span className="text-muted text-sm line-clamp-1">
                <span className="text-xs font-bold text-subtle pr-2">{item.quantity}x</span>
                {item.name}
              </span>
              <span className="text-content font-semibold text-sm">
                {formatPrice(lineTotal(item.price, item.quantity))}
              </span>
            </span>
          </li>
        ))}
      </ul>
      <hr className="border-line mb-3" />
      <div className="flex items-center justify-between">
        <span className="text-content text-xl font-bold">Total</span>
        <span className="text-content text-xl font-bold">{formatPrice(totalPrice)}</span>
      </div>
      <Button onClick={() => void navigate('/checkout')} className="w-full mt-3">
        Checkout
      </Button>
    </>
  );
};

export default CartSidebar;
