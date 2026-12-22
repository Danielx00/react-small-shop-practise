import { useDeferredValue, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router';
import SearchBar from '../../components/common/SearchBar/SearchBar';
import Card from '../../components/common/Card/Card';
import CategoryChips from '../../features/products/components/CategoryChips';
import CategoryItem from '../../features/products/components/CategoryItem';
import ProductsList from '../../features/products/components/ProductsList';
import CartSidebar from '../../features/cart/components/CartSidebar';
import { PRODUCTS } from '../../data/products';
import type { Category } from '../../types/Category/category.types';
import type { Product } from '../../types/Products/products.types';
import { SHOP_NAME } from '../../config/shop';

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

const fetchProducts = () =>
  new Promise<Product[]>(resolve => setTimeout(() => resolve(PRODUCTS), 1000));

const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    void fetchProducts().then(products => {
      if (ignore) return;
      setAllProducts(products);
      setIsLoading(false);
    });
    return () => {
      ignore = true;
    };
  }, []);

  const categories = findUniqueCategories(allProducts);
  const categoryParam = searchParams.get('category');
  const category =
    categoryParam && categories.some(({ id }) => id === categoryParam)
      ? categoryParam
      : DEFAULT_CATEGORY;

  const query = (searchParams.get('q') ?? '').trim().toLowerCase();
  const deferredQuery = useDeferredValue(query);

  const products = allProducts.filter(
    product =>
      (category === DEFAULT_CATEGORY || product.category.id === category) &&
      product.name.toLowerCase().includes(deferredQuery)
  );

  const handleCategoryChange = (chip: Category) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      if (chip.id === DEFAULT_CATEGORY) next.delete('category');
      else next.set('category', chip.id);
      return next;
    });
  };

  return (
    <>
      <title>{`${SHOP_NAME} - Products`}</title>
      <section className="flex flex-1 flex-col">
        <h1 className="sr-only">Shop products</h1>
        <div className="md:flex items-center gap-9">
          <SearchBar
            id="search"
            placeholder="Search products"
            className="my-4 max-w-3xs lg:hidden md:min-w-75"
          />
          <CategoryChips
            className="lg:hidden"
            chips={categories}
            value={category}
            onChange={handleCategoryChange}
            aria-label="Product categories"
          />
        </div>
        <div className="flex-1 lg:grid lg:grid-cols-[auto_1fr] lg:items-start gap-6">
          <aside className="hidden lg:flex lg:flex-col mt-10 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-9rem)] lg:overflow-y-auto">
            <Card title="Categories" className="w-xs shrink-0">
              <ul aria-label="Product categories">
                {categories.map(item => (
                  <CategoryItem
                    key={item.id}
                    category={item}
                    isActive={item.id === category}
                    onChange={handleCategoryChange}
                  />
                ))}
              </ul>
            </Card>
            <Card title="Your cart" className="w-xs mt-5 flex flex-col min-h-0 has-[ul]:min-h-60">
              <CartSidebar />
            </Card>
          </aside>
          <ProductsList products={products} sectionTitle="Products" isLoading={isLoading} />
        </div>
      </section>
    </>
  );
};

export default HomePage;
