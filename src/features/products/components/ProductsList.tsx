import type { Product } from '../../../types/Products/products.types';
import CardSkeleton from '../../../components/common/Card/CardSkeleton';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  sectionTitle: string;
  isLoading?: boolean;
}

const SKELETON_COUNT = 8;
const skeletonVisibility = (index: number) => {
  if (index < 2) return '';
  if (index < 4) return 'hidden sm:block';
  return 'hidden xl:block';
};

const ProductsList = ({ products, sectionTitle, isLoading = false }: Props) => {
  const productsLength = products.length;
  return (
    <section aria-labelledby="products-heading" aria-busy={isLoading} className="min-w-0">
      <div className="flex items-end justify-between">
        <h3
          id="products-heading"
          className="text-xl font-bold text-content mt-4 md:mt-2 lg:mt-10 md:text-2xl"
        >
          {sectionTitle}
        </h3>

        <span className="text-sm text-subtle">
          {isLoading
            ? 'Loading…'
            : productsLength === 1
              ? productsLength + ' item'
              : productsLength + ' items'}
        </span>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-4 gap-4  lg:gap-5 my-4">
        {isLoading
          ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <CardSkeleton key={index} className={skeletonVisibility(index)} />
            ))
          : products.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                className="transition-transform ease-in hover:scale-y-102 hover:scale-x-102  xl:hover:scale-y-104 xl:hover:scale-x-104"
              />
            ))}
      </ul>
    </section>
  );
};

export default ProductsList;
