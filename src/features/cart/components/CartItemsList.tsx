import { useRef } from 'react';
import { flushSync } from 'react-dom';
import { Minus, Plus } from 'lucide-react';
import { twMerge } from 'tailwind-merge';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  decreaseItemQuantity,
  increaseItemQuantity,
  selectCartItems,
} from '../../../store/cart/cart-slice';
import { formatPrice } from '../../../utils/formatPrice';
import { lineTotal } from '../../../utils/money';
import type { CartItem } from '../../../types/Cart/cart.types';

interface Props {
  editable?: boolean;
  className?: string;
  onEmpty?: () => void;
}

const iconButtonClasses =
  'cursor-pointer border rounded-md p-0.5 motion-safe:active:scale-105 hover:bg-active-bg';

const CartItemsList = ({ editable = false, className, onEmpty }: Props) => {
  const items = useAppSelector(selectCartItems);
  const dispatch = useAppDispatch();
  const listRef = useRef<HTMLUListElement>(null);

  const handleDecrease = (item: CartItem, index: number) => {
    const isRemoving = item.quantity === 1;
    // Commit the removal synchronously so the DOM is up to date before moving focus.
    flushSync(() => {
      dispatch(decreaseItemQuantity(item.id));
    });
    if (!isRemoving) return;

    // The focused button was removed with its row: move focus to the row that took its place.
    const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>('[data-decrease]');
    const next = buttons?.[Math.min(index, buttons.length - 1)];
    if (next) next.focus();
    else onEmpty?.();
  };

  return (
    <ul
      ref={listRef}
      aria-label="Cart items"
      className={twMerge('overflow-auto scrollbar-gutter-stable scrollbar-thumb-subtle', className)}
    >
      {items.map((item, index) => (
        <li key={item.id} className="pr-1 flex items-center">
          <img alt="" src={item.image} className="w-12 h-12 object-contain" />
          <div className="flex justify-between items-center gap-10 flex-1">
            <div className="p-4">
              <p className="text-sm text-content font-medium">{item.name}</p>
              {editable ? (
                <div className="flex items-center gap-3 text-content mt-2">
                  <button
                    type="button"
                    data-decrease
                    aria-label={`Decrease quantity of ${item.name}`}
                    className={iconButtonClasses}
                    onClick={() => handleDecrease(item, index)}
                  >
                    <Minus aria-hidden />
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    aria-label={`Increase quantity of ${item.name}`}
                    className={iconButtonClasses}
                    onClick={() => dispatch(increaseItemQuantity(item.id))}
                  >
                    <Plus aria-hidden />
                  </button>
                </div>
              ) : (
                <p className="text-xs text-subtle mt-1">Quantity: {item.quantity}</p>
              )}
            </div>
            <p className="text-sm text-content font-bold">
              {formatPrice(lineTotal(item.price, item.quantity))}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default CartItemsList;
