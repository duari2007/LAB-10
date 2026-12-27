import { useEffect, useState, useMemo } from 'react';
import { fetchProducts, searchProducts } from '../api/client';
import useDebounce from '../hooks/useDebounce';
import ProductCard from '../components/ProductCard/ProductCard';
import FilterBar from '../components/FilterBar/FilterBar';
import { Loader, ErrorState, EmptyState } from '../components/StatusView/StatusView';
import styles from './HomePage.module.css';

const INITIAL_FILTERS = {
  query: '', category: '', priceMin: '', priceMax: '', inStockOnly: false,
};

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const debouncedQuery = useDebounce(filters.query, 300);

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    setError(null);
    const loader = debouncedQuery
      ? searchProducts(debouncedQuery, controller.signal)
      : fetchProducts(controller.signal);
    loader
      .then((data) => { setProducts(data); setStatus('success'); })
      .catch((e) => {
        if (e.name === 'AbortError') return;
        setError(e.message); setStatus('error');
      });
    return () => controller.abort();
  }, [debouncedQuery]);

  const filtered = useMemo(() => {
    const min = filters.priceMin === '' ? -Infinity : Number(filters.priceMin);
    const max = filters.priceMax === '' ? Infinity : Number(filters.priceMax);
    return products.filter((p) => {
      if (filters.category && !p.category.toLowerCase().includes(filters.category.toLowerCase())) return false;
      if (p.price < min || p.price > max) return false;
      if (filters.inStockOnly && !p.inStock) return false;
      return true;
    });
  }, [products, filters]);

  const retry = () => setFilters((f) => ({ ...f }));

  return (
    <section>
      <h1>Каталог товаров</h1>
      <FilterBar filters={filters} onChange={setFilters} />
      {status === 'loading' && <Loader />}
      {status === 'error' && <ErrorState message={error} onRetry={retry} />}
      {status === 'success' && filtered.length === 0 && <EmptyState />}
      {status === 'success' && filtered.length > 0 && (
        <div className={styles.grid}>
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </section>
  );
}