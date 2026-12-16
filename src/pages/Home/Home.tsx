import Chips from '../../features/dashboard/components/Chips';
import SearchBar from '../../components/common/SearchBar/SearchBar';
import { useSearchParams } from 'react-router-dom';
import type { Category } from '../../types/Category/category.types';
import type { Product } from '../../types/Products/products.types';
import Card from '../../components/common/Card/Card';
import CartCategoryItem from '../../features/dashboard/components/CartCategoryItem';
import CartDetails from '../../features/dashboard/components/CartDetails';
import { PRODUCTS } from '../../utils/constans';
import ProductsList from '../../features/dashboard/components/ProductsList';
import { useEffect, useState } from 'react';

const DEFAULT_CATEGORY = 'all';

const findUniqueCategories = (products: Product[]): Category[] => {
  const byId = new Map<string, Category>();

  products.forEach(({ category }) => {
    const existing = byId.get(category.id);
    if (existing) {
      existing.count = (existing.count ?? 0) + 1;
    } else {
      byId.set(category.id, { ...category, count: 1 });
    }
  });

  return [{ id: DEFAULT_CATEGORY, text: 'All', count: products.length }, ...byId.values()];
};

const categories = findUniqueCategories(PRODUCTS);

const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const searchTerm = searchParams.get('q');
  const categoryParam = searchParams.get('category');
  const category = categories.some(category => category.id === categoryParam)
    ? categoryParam!
    : DEFAULT_CATEGORY;

  const query = searchTerm?.trim().toLowerCase() ?? '';
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 300);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAllProducts(PRODUCTS);
      setIsLoading(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const products = allProducts.filter(
    product =>
      (category === DEFAULT_CATEGORY || product.category.id === category) &&
      product.name.toLowerCase().includes(debouncedQuery)
  );

  const handleChipChange = (chip: Category) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (chip.id === DEFAULT_CATEGORY) next.delete('category');
      else next.set('category', chip.id);
      return next;
    });
  };

  return (
    <section className="flex flex-1 flex-col">
      <div className="md:flex items-center gap-9">
        <SearchBar
          id="search"
          placeholder="Search products"
          className="my-4 max-w-3xs lg:hidden md:min-w-75"
        />
        <Chips
          className="lg:hidden"
          chips={categories}
          value={category}
          onChange={handleChipChange}
          aria-label="Product categories"
        />
      </div>
      <div className="flex-1 lg:grid lg:grid-cols-[auto_1fr] lg:items-start gap-6">
        <aside className="hidden lg:flex lg:flex-col mt-10 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto">
          <Card title="Categories" className="w-xs shrink-0">
            <ul aria-label="Product categories desktop">
              {categories.map(item => (
                <CartCategoryItem
                  key={item.id}
                  category={item}
                  isActive={item.id === category}
                  onChange={handleChipChange}
                />
              ))}
            </ul>
          </Card>
          <Card title="Your cart" className="w-xs mt-5 flex flex-col min-h-0 has-[ul]:min-h-60">
            <CartDetails />
          </Card>
        </aside>
        <ProductsList products={products} sectionTitle="Products" isLoading={isLoading} />
      </div>
    </section>
  );
};
export default HomePage;
