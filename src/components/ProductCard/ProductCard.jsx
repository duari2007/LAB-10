import { Link } from 'react-router-dom';
import { useState } from 'react';
import { formatPrice } from '../../utils/formatters';
import { useCart } from '../../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const [imgSrc, setImgSrc] = useState(product.image);
  const { addItem } = useCart();

  return (
    <article className={styles.card}>
      <img
        src={imgSrc}
        alt={product.title}
        onError={() => setImgSrc('/placeholder.svg')}
        className={styles.image}
      />
      <div className={styles.body}>
        <h3 className={styles.title}>
          <Link to={`/product/${product.id}`}>{product.title}</Link>
        </h3>
        <p className={styles.category}>{product.category}</p>
        <div className={styles.row}>
          <strong>{formatPrice(product.price)}</strong>
          <span className={product.inStock ? styles.stock : styles.out}>
            {product.inStock ? 'В наличии' : 'Нет в наличии'}
          </span>
        </div>
        <button
          disabled={!product.inStock}
          onClick={() => addItem(product)}
          className={styles.button}
        >
          В корзину
        </button>
      </div>
    </article>
  );
}