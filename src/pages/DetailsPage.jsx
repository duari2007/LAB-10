import { useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { fetchProductById } from '../api/client';
import { Loader, ErrorState } from '../components/StatusView/StatusView';
import { formatPrice } from '../utils/formatters';
import { useCart } from '../context/CartContext';
import styles from './DetailsPage.module.css';

export default function DetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { addItem } = useCart();
  const [product, setProduct] = useState(null);
  const [status, setStatus] = useState('loading');
  const [error, setError] = useState(null);
  const [imgSrc, setImgSrc] = useState('');

  const backTo = location.state?.from || '/';

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');
    fetchProductById(id, controller.signal)
      .then((p) => { setProduct(p); setImgSrc(p.image); setStatus('success'); })
      .catch((e) => {
        if (e.name === 'AbortError') return;
        setError(e.message); setStatus('error');
      });
    return () => controller.abort();
  }, [id]);

  if (status === 'loading') return <Loader />;
  if (status === 'error') return <ErrorState message={error} onRetry={() => navigate(0)} />;

  return (
    <article className={styles.detail}>
      <button onClick={() => navigate(backTo)} className={styles.back}>← Назад</button>
      <img
        src={imgSrc || '/placeholder.svg'}
        alt={product.title}
        onError={() => setImgSrc('/placeholder.svg')}
        className={styles.image}
      />
      <div className={styles.info}>
        <h1>{product.title}</h1>
        <p className={styles.category}>{product.category}</p>
        <p className={styles.desc}>{product.description}</p>
        <p className={styles.price}>{formatPrice(product.price)}</p>
        <p className={styles.rating}>★ {product.rating}</p>
        <p className={product.inStock ? styles.stock : styles.out}>
          {product.inStock ? 'В наличии' : 'Нет в наличии'}
        </p>
        <button
          disabled={!product.inStock}
          onClick={() => addItem(product)}
          className={styles.button}
        >
          Добавить в корзину
        </button>
      </div>
    </article>
  );
}