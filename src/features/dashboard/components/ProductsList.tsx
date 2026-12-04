import type { Product } from '../../../types/Products/products.types';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  sectionTitle: string;
}

const ProductsList = ({ products, sectionTitle }: Props) => {
  const productsLength = products.length;
  return (
    <section aria-labelledby="products-heading" className="min-w-0">
      <div className="flex items-end justify-between">
        <h3
          id="products-heading"
          className="text-xl font-bold text-content mt-4 md:mt-2 lg:mt-10 md:text-2xl"
        >
          {sectionTitle}
        </h3>

        <span className="text-sm text-subtle">
          {' '}
          {productsLength === 1 ? productsLength + ' item' : productsLength + ' items'}
        </span>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2  xl:grid-cols-4 gap-4  lg:gap-5 my-4">
        {products.map(product => (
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
