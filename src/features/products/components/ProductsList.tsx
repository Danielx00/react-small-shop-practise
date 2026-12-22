import { useId, useState } from 'react';
import type { Product } from '../../../types/Products/products.types';
import CardSkeleton from '../../../components/common/Card/CardSkeleton';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  sectionTitle: string;
  isLoading?: boolean;
}

const SKELETON_COUNT = 8;
const EAGER_IMAGE_COUNT = 4;
const skeletonVisibility = (index: number) => {
  if (index < 2) return '';
  if (index < 4) return 'hidden sm:block';
  return 'hidden xl:block';
};

const ProductsList = ({ products, sectionTitle, isLoading = false }: Props) => {
  const headingId = useId();
  const count = products.length;

  const [announcement, setAnnouncement] = useState<{ id: number; text: string } | null>(null);

  const handleAdded = (product: Product) => {
    setAnnouncement(prev => ({ id: (prev?.id ?? 0) + 1, text: `${product.name} added to cart` }));
  };

  return (
    <section aria-labelledby={headingId} aria-busy={isLoading} className="min-w-0">
      <div className="flex items-end justify-between">
        <h2
          id={headingId}
          className="text-xl font-bold text-content mt-4 md:mt-2 lg:mt-10 md:text-2xl"
        >
          {sectionTitle}
        </h2>
        <span role="status" className="text-sm text-subtle">
          {isLoading ? 'Loading…' : `${count} ${count === 1 ? 'item' : 'items'}`}
        </span>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 my-4">
        {isLoading
          ? Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <CardSkeleton key={index} className={skeletonVisibility(index)} />
            ))
          : products.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                isAboveFold={index < EAGER_IMAGE_COUNT}
                onAdded={handleAdded}
                className="transition-transform ease-in motion-safe:hover:scale-y-102 motion-safe:hover:scale-x-102 xl:motion-safe:hover:scale-y-104 xl:motion-safe:hover:scale-x-104"
              />
            ))}
      </ul>
      <p role="status" className="sr-only">
        {announcement && <span key={announcement.id}>{announcement.text}</span>}
      </p>
    </section>
  );
};

export default ProductsList;
