import { useState } from 'react';
import { Check, ShoppingCart } from 'lucide-react';
import Button from '../../../components/common/Button/Button';
import Card from '../../../components/common/Card/Card';
import { addItemToCart } from '../../../store/cart/cart-slice';
import { useAppDispatch } from '../../../store/hooks';
import type { Product } from '../../../types/Products/products.types';
import { formatPrice } from '../../../utils/formatPrice';

interface Props {
  product: Product;
  className?: string;
  isAboveFold?: boolean;
  onAdded?: (product: Product) => void;
}

const ProductCard = ({ product, className, isAboveFold = false, onAdded }: Props) => {
  const dispatch = useAppDispatch();
  const [addCount, setAddCount] = useState(0);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddToCart = () => {
    dispatch(addItemToCart(product));
    setAddCount(count => count + 1);
    setIsAdded(true);
    onAdded?.(product);
  };

  return (
    <li className={className}>
      <Card as="article" className="transition-shadow hover:shadow-md overflow-hidden">
        <div className="aspect-square max-h-52 sm:max-h-none lg:aspect-4/3 w-full overflow-hidden">
          <img
            alt=""
            src={product.image}
            loading={isAboveFold ? 'eager' : 'lazy'}
            className="block h-full w-full object-contain p-2"
          />
        </div>

        <p className="mt-3 text-xs uppercase tracking-wide text-subtle md:mt-4 line-clamp-1">
          {product.category.text}
        </p>
        <h3 className="mt-1 line-clamp-2 min-h-[2lh] text-sm font-semibold text-content md:text-base">
          {product.name}
        </h3>

        <div className="mt-auto pt-3">
          <p className="mb-3 text-base font-bold text-content md:text-lg">
            {formatPrice(product.price)}
          </p>
          <Button
            onClick={handleAddToCart}
            className={`flex w-full items-center justify-center gap-2 motion-safe:active:scale-95 ${
              isAdded
                ? 'bg-ok-bg text-ok-text enabled:hover:bg-ok-bg enabled:hover:text-ok-text'
                : ''
            }`}
          >
            {isAdded ? (
              <span
                key={addCount}
                className="flex items-center gap-2 animate-added"
                onAnimationEnd={() => setIsAdded(false)}
              >
                <Check aria-hidden className="size-4" /> Added
              </span>
            ) : (
              <>
                <ShoppingCart aria-hidden className="size-4" /> Add to cart
              </>
            )}
          </Button>
        </div>
      </Card>
    </li>
  );
};

export default ProductCard;
