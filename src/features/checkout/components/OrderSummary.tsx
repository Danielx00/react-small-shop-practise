import { useAppSelector } from '../../../store/hooks';
import { selectCartTotal } from '../../../store/cart/cart-slice';
import { formatPrice } from '../../../utils/formatPrice';
import { fromCents, toCents } from '../../../utils/money';
import CartItemsList from '../../cart/components/CartItemsList';

interface Props {
  deliveryCost?: number;
}

const OrderSummary = ({ deliveryCost }: Props) => {
  const subtotal = useAppSelector(selectCartTotal);
  const hasDelivery = deliveryCost !== undefined;
  const total = fromCents(toCents(subtotal) + toCents(deliveryCost ?? 0));

  return (
    <>
      <CartItemsList />
      <hr className="border-line mt-4" />
      <div className="flex items-center justify-between px-2 mt-2">
        <p className="text-sm text-subtle">Delivery</p>
        {hasDelivery ? (
          <span className="text-sm text-content">
            {deliveryCost === 0 ? 'Free' : formatPrice(deliveryCost)}
          </span>
        ) : (
          <span className="text-sm text-subtle">Choose a shipping method</span>
        )}
      </div>
      <div className="flex justify-between mt-3 px-2">
        <p className="text-content text-lg font-bold">{hasDelivery ? 'Total' : 'Subtotal'}</p>
        <p className="text-content text-lg font-bold">{formatPrice(total)}</p>
      </div>
    </>
  );
};

export default OrderSummary;
